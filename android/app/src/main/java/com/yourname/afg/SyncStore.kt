package com.yourname.afg

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject

/** Everything Kotlin remembers between runs (small values only). Safe to call from any thread. */
object SyncStore {
    private fun p(c: Context) = c.applicationContext.getSharedPreferences("afg_native", Context.MODE_PRIVATE)

    // ---- Server address (set from config.js -> AFG_SYNC_API by native.js) ----
    fun api(c: Context): String = p(c).getString("api", "") ?: ""
    fun setApi(c: Context, v: String) = p(c).edit().putString("api", v.trim().trimEnd('/')).apply()

    // ---- login token: the server only accepts uploads that carry it (set by native.js after login, cleared at logout) ----
    fun token(c: Context): String = p(c).getString("tok", "") ?: ""
    fun setToken(c: Context, v: String) = p(c).edit().putString("tok", v.trim()).apply()

    // ---- last theme, so the status bar is right the instant the app opens (before the web page loads) ----
    fun isDark(c: Context): Boolean = p(c).getBoolean("dark", true)
    fun setDark(c: Context, v: Boolean) = p(c).edit().putBoolean("dark", v).apply()

    // ---- last announcements list received in the background (JSON array text) ----
    fun announcementsJson(c: Context): String = p(c).getString("ann", "[]") ?: "[]"
    fun setAnnouncementsJson(c: Context, v: String) = p(c).edit().putString("ann", v).apply()

    // ---- ids we already know about. null = never synced yet (first sync is silent) ----
    @Synchronized
    fun seen(c: Context): Set<String>? {
        val raw = p(c).getString("seen", null) ?: return null
        return try {
            val a = JSONArray(raw)
            (0 until a.length()).map { a.getString(it) }.toSet()
        } catch (e: Exception) { null }
    }

    @Synchronized
    fun setSeen(c: Context, ids: Collection<String>) {
        val a = JSONArray()
        ids.toList().takeLast(300).forEach { a.put(it) }
        p(c).edit().putString("seen", a.toString()).apply()
    }

    // ---- tap on a notification: where the app should go once it is open ----
    fun setPendingOpen(c: Context, v: String) = p(c).edit().putString("open", v).apply()
    @Synchronized
    fun consumeOpen(c: Context): String {
        val v = p(c).getString("open", "") ?: ""
        if (v.isNotEmpty()) p(c).edit().remove("open").apply()
        return v
    }

    // ---- upload queue: messages waiting for internet ----
    data class Out(val id: String, val path: String, val body: String)

    @Synchronized
    fun outbox(c: Context): List<Out> {
        val raw = p(c).getString("outbox", "[]") ?: "[]"
        return try {
            val a = JSONArray(raw)
            (0 until a.length()).map {
                val o = a.getJSONObject(it)
                Out(o.getString("id"), o.getString("path"), o.getString("body"))
            }
        } catch (e: Exception) { emptyList() }
    }

    private fun writeOutbox(c: Context, items: List<Out>) {
        val a = JSONArray()
        items.takeLast(200).forEach {
            a.put(JSONObject().put("id", it.id).put("path", it.path).put("body", it.body))
        }
        p(c).edit().putString("outbox", a.toString()).apply()
    }

    @Synchronized
    fun addOutbox(c: Context, path: String, body: String) {
        val id = System.currentTimeMillis().toString(36) + (0..9999).random()
        writeOutbox(c, outbox(c) + Out(id, path, body))
    }

    @Synchronized
    fun removeOutbox(c: Context, id: String) = writeOutbox(c, outbox(c).filter { it.id != id })
}
