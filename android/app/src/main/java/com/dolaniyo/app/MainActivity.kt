package com.dolaniyo.app

import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.content.pm.ActivityInfo
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.SystemClock
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import android.view.View
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import org.json.JSONObject

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private var lastBackPressAt = 0L

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE)
        applyOrientation(prefs.getString(KEY_ORIENTATION, "auto") ?: "auto")

        WindowCompat.setDecorFitsSystemWindows(window, false)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        hideSystemBars()

        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG)

        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView = WebView(this).apply {
            setBackgroundColor(Color.parseColor("#0a1633"))
            setLayerType(View.LAYER_TYPE_HARDWARE, null)
            overScrollMode = View.OVER_SCROLL_NEVER
            isHapticFeedbackEnabled = false

            settings.apply {
                javaScriptEnabled = true
                domStorageEnabled = true
                mediaPlaybackRequiresUserGesture = false
                allowFileAccess = false
                allowContentAccess = false
                setSupportZoom(false)
                builtInZoomControls = false
                displayZoomControls = false
                useWideViewPort = true
                loadWithOverviewMode = true
                mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
                userAgentString = "$userAgentString DolaniyoAndroid/${BuildConfig.VERSION_NAME}"
            }

            addJavascriptInterface(AndroidBridge(), "DolaniyoAndroid")
            webChromeClient = WebChromeClient()
            webViewClient = object : WebViewClient() {
                override fun shouldInterceptRequest(
                    view: WebView,
                    request: WebResourceRequest,
                ): WebResourceResponse? {
                    return assetLoader.shouldInterceptRequest(request.url)
                }

                override fun shouldOverrideUrlLoading(
                    view: WebView,
                    request: WebResourceRequest,
                ): Boolean {
                    val uri = request.url
                    if (uri.host == ASSET_HOST) {
                        return false
                    }
                    return try {
                        startActivity(Intent(Intent.ACTION_VIEW, uri))
                        true
                    } catch (_: Exception) {
                        true
                    }
                }
            }
        }

        setContentView(webView)

        onBackPressedDispatcher.addCallback(
            this,
            object : OnBackPressedCallback(true) {
                override fun handleOnBackPressed() {
                    webView.evaluateJavascript(
                        "(function(){ return window.__yilanAndroidBack ? window.__yilanAndroidBack() : false; })()",
                    ) { result ->
                        if (result == "true") return@evaluateJavascript
                        val now = SystemClock.elapsedRealtime()
                        if (now - lastBackPressAt < BACK_EXIT_WINDOW_MS) {
                            finish()
                        } else {
                            lastBackPressAt = now
                            Toast.makeText(
                                this@MainActivity,
                                R.string.exit_toast,
                                Toast.LENGTH_SHORT,
                            ).show()
                        }
                    }
                }
            },
        )

        val initialCode = extractRoomCode(intent)
        val startUrl = if (initialCode != null) "$ENTRY_URL?oda=${Uri.encode(initialCode)}" else ENTRY_URL
        webView.loadUrl(startUrl)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        val code = extractRoomCode(intent) ?: return
        val quoted = JSONObject.quote(code)
        webView.evaluateJavascript(
            "(function(){ if (window.__yilanOpenRoom) window.__yilanOpenRoom($quoted); })()",
            null,
        )
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) hideSystemBars()
    }

    override fun onStart() {
        super.onStart()
        webView.onResume()
    }

    override fun onResume() {
        super.onResume()
        hideSystemBars()
    }

    override fun onStop() {
        webView.onPause()
        super.onStop()
    }

    override fun onDestroy() {
        webView.stopLoading()
        webView.destroy()
        super.onDestroy()
    }

    private fun hideSystemBars() {
        val controller = WindowInsetsControllerCompat(window, window.decorView)
        controller.systemBarsBehavior =
            WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        controller.hide(WindowInsetsCompat.Type.systemBars())
    }

    private fun applyOrientation(mode: String) {
        requestedOrientation = if (mode == "landscape") {
            ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
        } else {
            ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED
        }
    }

    private fun extractRoomCode(intent: Intent?): String? {
        val uri = intent?.data ?: return null
        val raw = uri.getQueryParameter("oda") ?: run {
            if (!uri.scheme.equals("dolaniyo", ignoreCase = true)) return null
            val segments = uri.pathSegments
            when {
                uri.host.equals("oda", ignoreCase = true) -> segments.firstOrNull()
                segments.size >= 2 && segments[0].equals("oda", ignoreCase = true) -> segments[1]
                else -> null
            }
        } ?: return null
        val sanitized = Regex("[^A-Za-z0-9]").replace(raw, "").uppercase()
        return if (sanitized.isNotEmpty() && sanitized.length <= 16) sanitized else null
    }

    private fun getVibrator(): Vibrator? {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            (getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as? VibratorManager)?.defaultVibrator
        } else {
            @Suppress("DEPRECATION")
            getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator
        }
    }

    private fun triggerHaptic(kind: String) {
        val vibrator = getVibrator() ?: return
        if (!vibrator.hasVibrator()) return
        try {
            when (kind) {
                "tap" -> vibrateOneShot(vibrator, 18L, 90)
                "kill" -> vibrateOneShot(vibrator, 32L, 140)
                "death" -> vibrateWaveform(vibrator, longArrayOf(0L, 45L, 40L, 90L), intArrayOf(0, 180, 0, 255))
                "blackHole" -> vibrateWaveform(
                    vibrator,
                    longArrayOf(0L, 40L, 35L, 60L, 35L, 110L),
                    intArrayOf(0, 140, 0, 200, 0, 255),
                )
            }
        } catch (_: Exception) {
            // Cihaz titreşimi desteklemiyorsa sessizce yok say
        }
    }

    private fun vibrateOneShot(vibrator: Vibrator, durationMs: Long, amplitude: Int) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            vibrator.vibrate(VibrationEffect.createOneShot(durationMs, amplitude))
        } else {
            @Suppress("DEPRECATION")
            vibrator.vibrate(durationMs)
        }
    }

    private fun vibrateWaveform(vibrator: Vibrator, timings: LongArray, amplitudes: IntArray) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            vibrator.vibrate(VibrationEffect.createWaveform(timings, amplitudes, -1))
        } else {
            @Suppress("DEPRECATION")
            vibrator.vibrate(timings, -1)
        }
    }

    private inner class AndroidBridge {
        @JavascriptInterface
        fun getAppVersion(): String = BuildConfig.VERSION_NAME

        @JavascriptInterface
        fun shareRoom(url: String, code: String) {
            runOnUiThread {
                try {
                    val shareIntent = Intent(Intent.ACTION_SEND).apply {
                        type = "text/plain"
                        putExtra(Intent.EXTRA_SUBJECT, getString(R.string.app_name))
                        putExtra(Intent.EXTRA_TEXT, getString(R.string.share_room_text, code, url))
                    }
                    startActivity(Intent.createChooser(shareIntent, getString(R.string.share_room_title)))
                } catch (_: Exception) {
                    // Paylaşım hedefi yoksa sessizce yok say
                }
            }
        }

        @JavascriptInterface
        fun setOrientation(mode: String) {
            val normalized = if (mode == "landscape") "landscape" else "auto"
            getSharedPreferences(PREFS_NAME, MODE_PRIVATE)
                .edit()
                .putString(KEY_ORIENTATION, normalized)
                .apply()
            runOnUiThread { applyOrientation(normalized) }
        }

        @JavascriptInterface
        fun vibrate(kind: String) {
            runOnUiThread { triggerHaptic(kind) }
        }
    }

    private companion object {
        const val ASSET_HOST = "appassets.androidplatform.net"
        const val ENTRY_URL = "https://$ASSET_HOST/assets/www/index.html"
        const val BACK_EXIT_WINDOW_MS = 2000L
        const val PREFS_NAME = "dolaniyo_prefs"
        const val KEY_ORIENTATION = "orientation"
    }
}
