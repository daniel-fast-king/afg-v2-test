package com.yourname.afg

import android.content.Intent
import android.os.Bundle
import androidx.activity.OnBackPressedCallback
import com.getcapacitor.BridgeActivity

class MainActivity : BridgeActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        registerPlugin(AfgNativePlugin::class.java)        // must come before super.onCreate
        super.onCreate(savedInstanceState)
        Edge.setup(this)
        Edge.apply(this, SyncStore.isDark(this))            // last known theme: no black flash on a light app
        installBack()
        handleIntent(intent)
    }

    /** Back works like every normal app:
     *  - the screens inside the app go back one step at a time (the web side listens for it)
     *  - at the very first screen the app goes to the background and STAYS in Recents, with its place kept.
     *    It never closes itself, so opening it again is instant and exactly where you left it. */
    private fun installBack() {
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                val wv = bridge?.webView
                if (wv != null && wv.canGoBack()) wv.goBack() else moveTaskToBack(true)
            }
        })
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleIntent(intent)
    }

    override fun onStart() {
        super.onStart()
        AppState.foreground = true
    }

    override fun onResume() {
        super.onResume()
        Edge.reapply(this)
    }

    override fun onStop() {
        AppState.foreground = false
        super.onStop()
    }

    /** a tapped notification carries EXTRA_OPEN; native.js picks it up (consumeOpen) */
    private fun handleIntent(i: Intent?) {
        if (i == null) return
        val to = i.getStringExtra(EXTRA_OPEN) ?: return
        i.removeExtra(EXTRA_OPEN)
        SyncStore.setPendingOpen(this, to)
        bridge?.triggerWindowJSEvent("afgopen", "{\"to\":\"$to\"}")
    }

    companion object {
        const val EXTRA_OPEN = "afg_open"
    }
}
