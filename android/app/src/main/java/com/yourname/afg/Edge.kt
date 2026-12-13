package com.yourname.afg

import android.app.Activity
import android.graphics.Color
import android.os.Build
import android.view.View
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat

/** Status bar + navigation bar: the app draws edge to edge and the system icons (clock, battery, signal...)
 *  are DARK on the light theme and WHITE on the dark theme, like the Claude app. */
object Edge {
    private const val DARK_BG = 0xFF000000.toInt()
    private const val LIGHT_BG = 0xFFF3F3F0.toInt()   // same colours as theme-color in core.js

    fun setup(a: Activity) {
        WindowCompat.setDecorFitsSystemWindows(a.window, false)
        val content = a.findViewById<View>(android.R.id.content)
        ViewCompat.setOnApplyWindowInsetsListener(content) { v, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            val ime = insets.getInsets(WindowInsetsCompat.Type.ime())
            v.setPadding(bars.left, bars.top, bars.right, maxOf(bars.bottom, ime.bottom))
            WindowInsetsCompat.CONSUMED
        }
        ViewCompat.requestApplyInsets(content)
    }

    @Suppress("DEPRECATION")
    fun apply(a: Activity, dark: Boolean) {
        val bg = if (dark) DARK_BG else LIGHT_BG
        val w = a.window
        w.statusBarColor = Color.TRANSPARENT
        // before Android 8 the navigation bar cannot have dark icons, so keep it black there
        w.navigationBarColor = if (Build.VERSION.SDK_INT >= 26) Color.TRANSPARENT else Color.BLACK
        if (Build.VERSION.SDK_INT >= 29) w.isNavigationBarContrastEnforced = false
        w.decorView.setBackgroundColor(bg)
        a.findViewById<View>(android.R.id.content).setBackgroundColor(bg)
        val c = WindowCompat.getInsetsController(w, w.decorView)
        c.isAppearanceLightStatusBars = !dark        // light bar => dark icons
        c.isAppearanceLightNavigationBars = !dark
    }
}
