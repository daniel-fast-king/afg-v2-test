package com.yourname.afg

import android.content.Context
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL

/** Tiny HTTP helpers. Network problems and server errors throw IOException (WorkManager retries later);
 *  a "no, that request is wrong" answer (4xx) throws IllegalStateException (not retried). */
object Net {
    private fun open(url: String, method: String): HttpURLConnection {
        val c = URL(url).openConnection() as HttpURLConnection
        c.requestMethod = method
        c.connectTimeout = 15_000
        c.readTimeout = 20_000
        c.setRequestProperty("Accept", "application/json")
        return c
    }

    private fun check(code: Int) {
        if (code in 200..299) return
        if (code == 408 || code == 429 || code >= 500) throw IOException("http $code")
        throw IllegalStateException("http $code")
    }

    fun get(url: String): String {
        val c = open(url, "GET")
        try {
            check(c.responseCode)
            if (c.contentLength > 1_000_000) throw IllegalStateException("too big")
            return c.inputStream.bufferedReader().use { it.readText() }
        } finally { c.disconnect() }
    }

    fun post(url: String, json: String) {
        val c = open(url, "POST")
        try {
            c.doOutput = true
            c.setRequestProperty("Content-Type", "application/json")
            c.outputStream.use { it.write(json.toByteArray(Charsets.UTF_8)) }
            check(c.responseCode)
        } finally { c.disconnect() }
    }

    /** Sends the waiting uploads, oldest first. Stops at the first network failure and keeps the rest for next time. */
    fun flushOutbox(ctx: Context, api: String) {
        for (item in SyncStore.outbox(ctx)) {
            try {
                post(api + item.path, item.body)
            } catch (e: IllegalStateException) {
                // the server refused this message for good: drop it so it does not block the queue
            }
            SyncStore.removeOutbox(ctx, item.id)
        }
    }
}
