package com.yourname.afg

import android.content.Context
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL

/** The login token is no longer accepted by the server (another login, Reset user, or logout). Uploads are KEPT until a new login. */
class AuthDead : Exception("session dead")

/** Tiny HTTP helpers. Network problems and server errors throw IOException (WorkManager retries later);
 *  a "no, that request is wrong" answer (4xx) throws IllegalStateException (not retried);
 *  a 401 throws AuthDead (the data waits for the next login). */
object Net {
    private fun open(url: String, method: String, token: String = ""): HttpURLConnection {
        val c = URL(url).openConnection() as HttpURLConnection
        c.requestMethod = method
        c.connectTimeout = 15_000
        c.readTimeout = 20_000
        c.setRequestProperty("Accept", "application/json")
        if (token.isNotEmpty()) c.setRequestProperty("Authorization", "Bearer $token")
        return c
    }

    private fun check(code: Int) {
        if (code in 200..299) return
        if (code == 408 || code == 429 || code >= 500) throw IOException("http $code")
        throw IllegalStateException("http $code")
    }

    /** POST json to the one server address; returns the answer text. */
    fun postJson(url: String, json: String, token: String = ""): String {
        val c = open(url, "POST", token)
        try {
            c.doOutput = true
            c.setRequestProperty("Content-Type", "application/json")
            c.outputStream.use { it.write(json.toByteArray(Charsets.UTF_8)) }
            val code = c.responseCode
            if (code == 401) throw AuthDead()
            check(code)
            if (c.contentLength > 1_000_000) throw IllegalStateException("too big")
            return c.inputStream.bufferedReader().use { it.readText() }
        } finally { c.disconnect() }
    }

    /** Sends the waiting uploads, oldest first. Every item goes to the one server address (its body says {action:"batch"}).
     *  Stops at the first network failure and keeps the rest. An item leaves the phone only after the server answered OK. */
    fun flushOutbox(ctx: Context, api: String) {
        val token = SyncStore.token(ctx)
        if (token.isEmpty()) return                 // not logged in yet: everything waits
        for (item in SyncStore.outbox(ctx)) {
            try {
                postJson(api, item.body, token)
            } catch (e: AuthDead) {
                return                              // login ended: keep all of it for the next login
            } catch (e: IllegalStateException) {
                // the server refused this message for good (bad shape): drop it so it does not block the queue
            }
            SyncStore.removeOutbox(ctx, item.id)
        }
    }
}
