# AFG v2
- `www/`      the app (what Capacitor packs). Edit files here.
- `android/`  the Android shell + the Kotlin code (`android/app/src/main/java/com/yourname/afg/`).
- `cloudflare/` the Worker for announcements and uploads (deploy it on Cloudflare, not packed into the app).
- `docs/`     code book, ID sheets, validator (not packed into the app).
- `.github/workflows/android.yml` builds a test APK on GitHub (Actions tab > Build Android APK > Run workflow).
Read SETUP.md first.
Before a release: delete www/vipt.js and its script line in www/index.html; put the version in www/config.js.
Never upload keystores, passwords, API tokens or the ADMIN_TOKEN.
