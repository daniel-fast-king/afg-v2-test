# AFG · setup and what changed

## 1. Where files go (inside `www/`)
| What | Folder | Then |
|---|---|---|
| Short notes (one `.js` per chapter) | `shortnotes/` | name `<subject>-ch<number>.js` |
| Exam pictures | `exams/images/` | names exactly as in `EXAM_FILES` (content.js) |
| Exam PDF / Word | `exams/pdf/` | same, and in `EXAM_FILES` use `pdf:"math 2012.pdf"` |
| Study materials | `study-materials/phy`, `math`, `logic`, `eng`, `geo`, `psychology` | add one line in `study-files.js` |
| PowerPoint | `pptx/` or the subject folder | see `pptx/README.txt` |

One exam can have both: `"Math|2017":{pics:["math 2017","math 2017 a"],pdf:"math 2017.pdf"}`.

## 2. The PDF-opens-like-a-picture bug
The exam card's **PDF** and **Picture** buttons both ran the same code, which ignored which button was tapped, so an exam that had
pictures always opened the picture viewer. Now PDF opens only the PDF/Word reader and Picture opens only the pictures
(`actions.js`, handler `view`). A button with nothing behind it is dimmed and shows a hint (`exams.js`, `gold.css`).

## 3. Cloudflare: the exact place
`www/config.js`, the line `const AFG_SYNC_API="";`  ->  `const AFG_SYNC_API="https://afg-api.YOURNAME.workers.dev";`
That is only the public URL of your Worker. Do not put a Cloudflare API token or key anywhere in this project.
The Worker code and steps are in `cloudflare/`. Leave `AFG_API` empty until the full backend (subscription, AI, media) exists.

## 4. Kotlin (already placed, nothing to copy)
`android/app/src/main/java/com/yourname/afg/`
- `MainActivity.kt`    opens the app, loads the saved theme first, handles notification taps
- `AfgNativePlugin.kt` the functions the web side calls (`www/native.js`)
- `Edge.kt`            status bar + navigation bar: dark icons on the light theme, white icons on the dark theme
- `SyncWorker.kt`      background job: sends waiting uploads, downloads announcements, shows notifications
- `Notifier.kt`, `Net.kt`, `SyncStore.kt` helpers
Gradle already has Kotlin and WorkManager added.

## 5. Build
GitHub > Actions > Build Android APK > Run workflow > download `afg-debug-apk`.
If the build fails, open the failed step, copy the red lines and send them back.

## 6. Good to know
- The Kotlin code has never been compiled or run on a phone by its author. The first build is the real test.
- Android lets background work run at most every 15 minutes, and some phones (Tecno, Infinix, Xiaomi...) delay it when the battery saver is aggressive.
  Instant push would need Firebase Cloud Messaging, which is a separate step.
- The first background check is silent (it only learns what already exists). Notifications start with announcements posted after that.
- The app id `com.yourname.afg` is a placeholder. To change it: `capacitor.config.json` (appId), `android/app/build.gradle` (namespace + applicationId),
  the `package` line and folder name of the 7 Kotlin files, and the `package` / import lines inside them.
- PDFs and PowerPoints inside the app make the APK bigger. Many large files are better downloaded on demand later (R2).
- To send something from the app to the Worker: `afgUpload("/events",{...})`. It is saved on the phone and sent when there is internet.
