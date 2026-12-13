package com.yourname.afg

import android.app.Activity
import android.graphics.Color
import android.graphics.drawable.ColorDrawable
import android.os.Build
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat

/** Status bar + navigation bar. The app draws edge to edge, and two real coloured strips (scrims) sit behind the
 *  system bars, so the colour is always right even when the phone, the theme or a maker skin tries to paint them.
 *  LIGHT app  -> light strips + DARK icons (clock, battery, signal)
 *  DARK app   -> black strips + WHITE icons */
object Edge {
    private const val DARK_BG = 0xFF000000.toInt()
    private const val LIGHT_BG = 0xFFF3F3F0.toInt()   // same colours as theme-color in core.js

    private var top: View? = null
    private var bottom: View? = null
    private var lastDark = true

    fun setup(a: Activity) {
        WindowCompat.setDecorFitsSystemWindows(a.window, false)
        val content = a.findViewById<View>(android.R.id.content)
        val root = a.window.decorView as ViewGroup

        top = View(a).also { root.addView(it, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, Gravity.TOP)) }
        bottom = View(a).also { root.addView(it, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, Gravity.BOTTOM)) }

        ViewCompat.setOnApplyWindowInsetsListener(content) { v, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            val ime = insets.getInsets(WindowInsetsCompat.Type.ime())
            val bot = maxOf(bars.bottom, ime.bottom)
            v.setPadding(bars.left, bars.top, bars.right, bot)
            size(top, bars.top)
            size(bottom, bars.bottom)                    // the keyboard is not a bar: only the real navigation bar gets a strip
            WindowInsetsCompat.CONSUMED
        }
        ViewCompat.requestApplyInsets(content)
    }

    private fun size(v: View?, h: Int) {
        if (v == null) return
        val lp = v.layoutParams ?: return
        if (lp.height != h) { lp.height = h; v.layoutParams = lp }
    }

    @Suppress("DEPRECATION")
    fun apply(a: Activity, dark: Boolean) {
        lastDark = dark
        val bg = if (dark) DARK_BG else LIGHT_BG
        val w = a.window
        w.statusBarColor = Color.TRANSPARENT
        // before Android 8 the navigation bar cannot have dark icons, so keep it black there
        w.navigationBarColor = if (Build.VERSION.SDK_INT >= 26) Color.TRANSPARENT else Color.BLACK
        if (Build.VERSION.SDK_INT >= 29) w.isNavigationBarContrastEnforced = false
        w.setBackgroundDrawable(ColorDrawable(bg))
        w.decorView.setBackgroundColor(bg)
        a.findViewById<View>(android.R.id.content).setBackgroundColor(bg)
        top?.setBackgroundColor(bg)
        bottom?.setBackgroundColor(if (Build.VERSION.SDK_INT >= 26) bg else Color.BLACK)
        val c = WindowCompat.getInsetsController(w, w.decorView)
        c.isAppearanceLightStatusBars = !dark        // light bar => dark icons
        c.isAppearanceLightNavigationBars = !dark
    }

    /** called again when the app comes back to the front: some phones reset the bar icons while the app is away */
    fun reapply(a: Activity) = apply(a, lastDark)
}
