# Keep the WebView bridge surface if native code is added later.
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
