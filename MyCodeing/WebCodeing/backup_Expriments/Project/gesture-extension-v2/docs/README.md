# Gesture-Controlled Browser Extension v1.0

Control any webpage with hand gestures via your webcam.
Uses MediaPipe Hands AI + Chrome Extension Manifest V3.

---

## Install in Chrome (2 minutes)

1. Unzip this folder
2. Open Chrome → `chrome://extensions`
3. Enable **Developer Mode** (top-right toggle)
4. Click **"Load unpacked"** → select this folder
5. Extension icon appears in toolbar ✅

---

## How to Use

1. Click extension icon in Chrome toolbar
2. Toggle **"Enable gestures"** ON
3. Allow camera permission when Chrome asks
4. Webcam preview appears bottom-right of every page
5. Show your hand — start gesturing!

---

## Gestures

| Gesture | Action |
|---|---|
| ✌ Two fingers move up | Scroll up |
| ✌ Two fingers move down | Scroll down |
| 👌 Pinch (thumb + index) | Zoom in |
| ✋ Open hand (all fingers) | Reset zoom |
| 👈 Swipe hand left | Go back |
| 👉 Swipe hand right | Go forward |

---

## Notes

- MediaPipe is bundled locally in the extension (no CDN dependency)
- All camera processing is local — no video is sent anywhere
- Works on any website

---

## Publish to Chrome Web Store

1. Zip this folder
2. Go to chrome.google.com/webstore/devconsole
3. Pay one-time $5 developer fee
4. Upload ZIP → fill details → submit
5. Live in 1-3 days for the whole world
