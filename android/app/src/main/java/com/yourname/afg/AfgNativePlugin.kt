package com.yourname.afg

import android.Manifest
import android.os.Build
import com.getcapacitor.JSObject
import com.getcapacitor.PermissionState
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import com.getcapacitor.annotation.Permission
import com.getcapacitor.annotation.PermissionCallback

/** The functions native.js can call:  Capacitor.registerPlugin("AfgNative").setTheme({dark:true}) ... */
@CapacitorPlugin(
    name = "AfgNative",
    permissions = [Permission(strings = [Manifest.permission.POST_NOTIFICATIONS], alias = "notifications")]
)
class AfgNativePlugin : Plugin() {

    /** { dark:Boolean } -> status bar / navigation bar icons follow the app theme */
    @PluginMethod
    fun setTheme(call: PluginCall) {
        val dark = call.getBoolean("dark", true) ?: true
        SyncStore.setDark(context, dark)
        val act = activity
        act?.runOnUiThread { Edge.apply(act, dark) }
        call.resolve()
    }

    /** { api:String, token:String } -> server address + login token; starts the background checks */
    @PluginMethod
    fun configure(call: PluginCall) {
        val api = (call.getString("api", "") ?: "").trim().trimEnd('/')
        if (!api.startsWith("https://")) {          // only secure addresses
            SyncStore.setApi(context, "")
            call.resolve()
            return
        }
        SyncStore.setApi(context, api)
        SyncStore.setToken(context, call.getString("token", "") ?: "")
        SyncScheduler.schedule(context)
        SyncScheduler.now(context)
        call.resolve()
    }

    @PluginMethod
    fun syncNow(call: PluginCall) {
        SyncScheduler.now(context)
        call.resolve()
    }

    /** -> { json:"[...]" } the announcements Kotlin downloaded last time (works offline) */
    @PluginMethod
    fun getAnnouncements(call: PluginCall) {
        call.resolve(JSObject().put("json", SyncStore.announcementsJson(context)))
    }

    /** { path:"/events", body:{...} } -> saved on the phone, sent when there is internet (app open or closed) */
    @PluginMethod
    fun enqueueUpload(call: PluginCall) {
        val path = call.getString("path", "") ?: ""
        val body = call.getObject("body")
        if (!Regex("^/[A-Za-z0-9/_\\-.?=&]*$").matches(path) || body == null) {
            call.reject("bad upload")
            return
        }
        val text = body.toString()
        if (text.length > 20_000) {
            call.reject("too big")
            return
        }
        SyncStore.addOutbox(context, path, text)
        SyncScheduler.now(context)
        call.resolve()
    }

    @PluginMethod
    fun notificationsStatus(call: PluginCall) {
        call.resolve(JSObject().put("enabled", Notifier.enabled(context)))
    }

    /** Android 13+ asks the user; older Android needs no question */
    @PluginMethod
    fun requestNotifications(call: PluginCall) {
        if (Build.VERSION.SDK_INT < 33 || getPermissionState("notifications") == PermissionState.GRANTED) {
            call.resolve(JSObject().put("enabled", Notifier.enabled(context)))
            return
        }
        requestPermissionForAlias("notifications", call, "notificationsResult")
    }

    @PermissionCallback
    private fun notificationsResult(call: PluginCall) {
        call.resolve(JSObject().put("enabled", Notifier.enabled(context)))
    }

    /** -> { to:"announcements" | "" } set when a notification was tapped; read once */
    @PluginMethod
    fun consumeOpen(call: PluginCall) {
        call.resolve(JSObject().put("to", SyncStore.consumeOpen(context)))
    }
}
