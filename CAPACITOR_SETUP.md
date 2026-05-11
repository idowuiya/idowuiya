# FreshSave — App Store Setup Guide (iOS + Android)

This app is now ready to be wrapped as a native iOS / Android app via **Capacitor**.
The React code stays identical — Capacitor just builds it into a native shell that can be
submitted to the Apple App Store and Google Play Store.

> ⚠️ I (the AI agent) cannot complete steps that require macOS / Xcode / Apple Developer
> account credentials. Those final steps must be done by you on a Mac (or via a cloud-Mac
> service like Codemagic / EAS Build).

---

## Prerequisites You Must Provide

| Item | Cost | Where to get it |
|---|---|---|
| **Apple Developer Program** (for App Store) | €99 / year | https://developer.apple.com/programs/ |
| **Google Play Console** (for Play Store) | $25 one-time | https://play.google.com/console |
| **Mac with Xcode 15+** (or cloud-Mac) | Free (Xcode) or ~$30/mo (cloud) | Mac App Store / macincloud.com / codemagic.io |
| **App icon source** 1024×1024 PNG | Free | Already generated in `/public/icon-512.png` (upscale to 1024) |
| **Privacy policy URL** | Free | Required by Apple/Google — host at `freshsave.de/privacy` |

---

## Step-by-Step (After Cloning the Repo to Your Mac)

### 1. Build the React web app

```bash
cd frontend
yarn install
yarn build           # produces /build folder
```

### 2. Add native platforms (one time, on Mac)

```bash
npx cap add ios
npx cap add android
```

This creates `/ios/` and `/android/` Xcode/Gradle projects.

### 3. Sync web build into native projects (every time after `yarn build`)

```bash
yarn build
npx cap sync
```

### 4. Open the iOS project in Xcode

```bash
npx cap open ios
```

In Xcode:
1. Select your **Apple Developer Team** under *Signing & Capabilities*
2. Set the **Bundle Identifier** to `de.freshsave.app` (matches `capacitor.config.json`)
3. Set the **Display Name** to `FreshSave`
4. Replace the default icon with the FreshSave icon set (generate via https://www.appicon.co from `icon-512.png`)
5. Build & run on a real iPhone or simulator: `Product → Run` (⌘R)

### 5. Submit to App Store Connect

In Xcode:
1. `Product → Archive`
2. Click **Distribute App → App Store Connect**
3. Upload
4. Log into https://appstoreconnect.apple.com
5. Create a new app, fill metadata (DE + EN description, screenshots, privacy policy URL)
6. Submit for review

**Review time:** 1–7 days typically.

### 6. Android (similar but easier)

```bash
npx cap open android
```

In Android Studio:
1. Build → Generate Signed Bundle / APK → Android App Bundle (`.aab`)
2. Upload to https://play.google.com/console
3. Fill store listing, submit

**Review time:** hours – 2 days.

---

## Asset Checklist for Submission

Apple and Google both require:

- [ ] **App icon** (1024×1024 for App Store, 512×512 for Play Store) — ready in `/public/icon-512.png`
- [ ] **Screenshots** for iPhone 6.7", 6.5", 5.5" and iPad 12.9" sizes
- [ ] **App description** (German + English, max 4000 chars)
- [ ] **Subtitle / short description** (max 30 chars Apple, 80 chars Google)
- [ ] **Keywords** (Apple, max 100 chars)
- [ ] **Privacy policy URL** — host at `https://freshsave.de/privacy`
- [ ] **Support email**
- [ ] **Marketing URL** (e.g. `https://freshsave.de`)
- [ ] **App category**: Food & Drink
- [ ] **Age rating**: 4+
- [ ] **Content rights**: confirm you own all content

---

## Pre-Written App Store Description

### English (4000 chars max)

> **FreshSave — Smart Food Waste Prevention**
>
> Stop wasting food. Save money. Eat better.
>
> FreshSave is the intelligent fridge tracker that uses AI to help you use up
> ingredients before they spoil. Just add what's in your fridge — by typing,
> scanning a barcode, or letting AI suggest — and FreshSave does the rest.
>
> **Key features:**
> • Smart freshness tracking with traffic-light alerts
> • AI recipe suggestions using exactly what you have
> • 7-day AI meal planning
> • Barcode scanner for instant item entry
> • Smart shopping list based on your fridge
> • Waste tracker — see how much money you save each week
> • Beautiful dark interface, German + English
>
> Built for home kitchens, restaurants, cafés, and hotels.
> 14-day free Pro trial — no credit card required.

### German

> **FreshSave — Schluss mit Lebensmittelverschwendung**
>
> Weniger wegwerfen. Mehr sparen. Besser essen.
>
> FreshSave ist der intelligente Kühlschrank-Tracker, der dir mit KI hilft,
> Zutaten zu verbrauchen, bevor sie verderben. Trag einfach ein, was du hast —
> per Eingabe, Barcode-Scan oder KI-Vorschlag — und FreshSave erledigt den Rest.
>
> **Hauptfunktionen:**
> • Intelligente Frische-Überwachung mit Ampelsystem
> • KI-Rezeptvorschläge aus deinen Zutaten
> • 7-Tage KI-Essensplaner
> • Barcode-Scanner für schnelles Hinzufügen
> • Intelligente Einkaufsliste
> • Verschwendungs-Tracker — sieh, wie viel du sparst
> • Schönes Dark-Design, Deutsch + Englisch
>
> Perfekt für Privatküchen, Restaurants, Cafés und Hotels.
> 14 Tage Pro kostenlos testen — keine Kreditkarte nötig.

---

## Cloud-Mac Alternative (if you don't own a Mac)

If you don't have a Mac, use **EAS Build** or **Codemagic** to build iOS in the cloud:

### Option A: Codemagic (recommended for Capacitor)
1. Sign up at https://codemagic.io
2. Connect your GitHub repo (push the code via Emergent's GitHub integration first)
3. Configure iOS workflow — Codemagic provides a free Mac VM
4. Cost: free tier 500 build min/month, then $0.038/min

### Option B: MacInCloud
1. Rent a Mac VM at https://www.macincloud.com (~$30/month managed plan)
2. Install Xcode + Node, then follow steps 4–5 above

---

## What Stays in Sync

When you publish updates to the website at `freshsave.de`:
- ✅ **PWA users** (installed via "Add to Home Screen") get updates automatically
- ⚠️ **App Store users** require you to: `yarn build && npx cap sync && rebuild + resubmit`

This is normal for any hybrid app on the App Store — Apple requires review for every update.

---

## Need Help?

The React code, AI backend, and Capacitor config are all ready. The remaining work is
strictly Apple/Google bureaucracy that requires your personal Apple Developer account.

When you've signed up for Apple Developer and have access to a Mac (or Codemagic), I can
help you with:
- Generating the full iOS icon set (all sizes from one source)
- Generating screenshots in all required iPhone/iPad sizes
- Building the privacy policy page
- Writing the App Store metadata in DE + EN
