package com.yourname.afg

import android.content.Context
import androidx.work.BackoffPolicy
import androidx.work.Constraints
import androidx.work.CoroutineWorker
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.ExistingWorkPolicy
import androidx.work.NetworkType
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.io.IOException
import java.util.concurrent.TimeUnit

/** Runs in the background (even when the app is closed) whenever there is internet:
 *  1. sends the waiting uploads  2. downloads announcements  3. shows a notification for each new one. */
class SyncWorker(ctx: Context, params: WorkerParameters) : CoroutineWorker(ctx, params) {

    override suspend fun doWork(): Result = withContext(Dispatchers.IO) {
        val ctx = applicationContext
        val api = SyncStore.api(ctx)
        if (api.isEmpty()) return@withContext Result.success()
        try {
            Net.flushOutbox(ctx, api)
            pullAnnouncements(ctx, api)
            Result.success()
        } catch (e: IOException) {
            if (runAttemptCount >= 4) Result.success() else Result.retry()   // no internet / server busy: try again later
        } catch (e: Exception) {
            Result.success()                                                  // bad data: do not loop forever
        }
    }

    private fun pullAnnouncements(ctx: Context, api: String) {
        val raw = Net.postJson(api, "{\"action\":\"announcements\"}", SyncStore.token(ctx))
        val arr: JSONArray = if (raw.trimStart().startsWith("[")) JSONArray(raw)
                             else JSONObject(raw).optJSONArray("items") ?: JSONArray()
        SyncStore.setAnnouncementsJson(ctx, arr.toString())

        val items = (0 until arr.length()).mapNotNull { arr.optJSONObject(it) }
            .filter { it.optString("id").isNotEmpty() && it.optString("title").isNotEmpty() }
        val seen = SyncStore.seen(ctx)
        val ids = items.map { it.getString("id") }

        if (seen == null) {                       // very first sync: remember what exists, do not notify for old news
            SyncStore.setSeen(ctx, ids)
            return
        }
        val fresh = items.filter { it.getString("id") !in seen }
        if (fresh.isEmpty()) return
        SyncStore.setSeen(ctx, seen + ids)

        if (AppState.foreground) return           // the app is open: it already shows them itself
        fresh.take(3).forEach {
            val id = it.getString("id")
            Notifier.show(ctx, id.hashCode(), it.optString("title").take(80), it.optString("body").take(300))
        }
        if (fresh.size > 3) Notifier.show(ctx, 7001, "AFG", "${fresh.size - 3} more announcements")
    }
}

object AppState {
    @Volatile var foreground = false
}

object SyncScheduler {
    private fun net() = Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build()

    /** Android allows background checks at most every 15 minutes. */
    fun schedule(ctx: Context) {
        val req = PeriodicWorkRequestBuilder<SyncWorker>(15, TimeUnit.MINUTES)
            .setConstraints(net())
            .setBackoffCriteria(BackoffPolicy.EXPONENTIAL, 1, TimeUnit.MINUTES)
            .build()
        WorkManager.getInstance(ctx.applicationContext)
            .enqueueUniquePeriodicWork("afg-sync", ExistingPeriodicWorkPolicy.UPDATE, req)
    }

    /** Run once as soon as there is internet (now, or later when the phone comes online). */
    fun now(ctx: Context) {
        val req = OneTimeWorkRequestBuilder<SyncWorker>().setConstraints(net()).build()
        WorkManager.getInstance(ctx.applicationContext)
            .enqueueUniqueWork("afg-sync-now", ExistingWorkPolicy.REPLACE, req)
    }
}
