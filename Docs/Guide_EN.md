# Penalty Arena (Android) — Guide, v1.0.0

## Install on a phone
1. Copy `APK/penaltyarena-1.0.0-release.apk` to the phone and allow installs from that app (browser/file manager).
2. If the app stays on the loading screen or shows an error, take a screenshot of that screen (it prints the stage, error, WebView version, WebGL support and screen size).

## Play
Landscape only, offline, no permissions. Kicker: touch to aim, hold to charge, release to shoot, two round buttons for curve. Goalkeeper: tap where you think the ball is going. Back button: in a game it returns to the menu; in the menu it exits.

## Upload to Cafe Bazaar
Create an app with package `com.hamidyarali.penaltyarena`, upload the APK, paste texts from `Docs/CafeBazaar_Store_Texts.md`, use images from `Screenshots/`, choose the age rating yourself. As you told me, publishing takes up to 3 working days after each submission (Thursday and Friday are not working days) and messages go to your registration email. For updates raise `version` in `Source/package.json` (versionCode = major*10000 + minor*100 + patch).

## Rebuild
Needs Node 18+, JDK 11+ and internet access to GitHub (tools are pinned by SHA-256).
```
cd Source && npm ci
sh scripts/make-keystore.sh     # only if you want a new key
node build-apk.mjs              # output: build/penaltyarena-<version>-release.apk
```
To reuse the delivered key set `PA_KS`, `PA_KS_ALIAS`, `PA_KS_PASS`, `PA_KEY_PASS` (values in `KEYSTORE_INFO.txt`). The script refuses debug certificates.

## Signing key
Own RSA-4096 release key valid until 2057, certificate owner `CN=Hamid Yarali`. It was generated in a cloud environment; generate your own with `make-keystore.sh` before the first release if you prefer. Losing the key means no more updates.

## Limitations
Not tested on a real phone or Android emulator. UI is Persian only. WebGL 3D may be slow on weak phones. Only the offline apktool build path was implemented and run; no Gradle project or GitHub Actions workflow was written.
