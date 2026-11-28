# FORMA — Native Android App Packaging & Build Guide

FORMA is fully optimized for mobile devices and supports both **Instant Android PWA Installation** and **Native Android .apk Compilation** via Capacitor.

---

## Method 1: Instant Android PWA Installation (Recommended & Fastest)
You do not need an app store to install FORMA on your Android device:
1. Open FORMA in **Google Chrome for Android**.
2. Tap the Chrome 3-dot menu in the top right corner.
3. Select **"Install App"** or **"Add to Home Screen"**.
4. FORMA will install instantly as a standalone native app with offline caching and zero browser chrome.

---

## Method 2: Native Android .apk Sideloading (Capacitor)
To build a signed native Android `.apk` file for sideloading or testing:

### Prerequisites
- Node.js & npm installed.
- **Android Studio** (with Android SDK and Gradle installed).

### Step-by-Step CLI Build Instructions

1. **Build the production web assets**:
   ```bash
   npm run build
   ```

2. **Initialize Capacitor Android platform** (if not already added):
   ```bash
   npx cap add android
   ```

3. **Sync web bundle to Android native project**:
   ```bash
   npx cap sync android
   ```

4. **Open Android Studio**:
   ```bash
   npx cap open android
   ```

5. **Build APK in Android Studio**:
   - In Android Studio, go to **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
   - Once complete, click **Locate** to find your compiled `app-debug.apk` ready for installation on any Android device.
