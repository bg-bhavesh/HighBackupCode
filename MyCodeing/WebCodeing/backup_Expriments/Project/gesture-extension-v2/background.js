// Background Service Worker
const DEFAULT_SETTINGS = {
  gestureEnabled: false,
  scrollSensitivity: 12,
  zoomSensitivity: 4,
  showOverlay: true
};

function ensureDefaultSettings() {
  chrome.storage.sync.get(null, (settings) => {
    if (chrome.runtime.lastError) return;

    const missing = {};
    for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
      if (typeof settings[key] === 'undefined') {
        missing[key] = value;
      }
    }

    if (Object.keys(missing).length > 0) {
      chrome.storage.sync.set(missing);
    }
  });
}

function broadcastGestureState(enabled) {
  chrome.tabs.query({}, (tabs) => {
    if (chrome.runtime.lastError || !tabs) return;

    for (const tab of tabs) {
      if (typeof tab.id !== 'number') continue;
      chrome.tabs.sendMessage(tab.id, {
        type: 'GESTURE_STATE_CHANGED',
        enabled
      }).catch(() => {});
    }
  });
}

chrome.runtime.onInstalled.addListener((details) => {
  ensureDefaultSettings();
  console.log(`[Gesture Browser] Installed/Updated: ${details.reason}`);
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GET_STATUS') {
    chrome.storage.sync.get(['gestureEnabled'], (data) => {
      sendResponse({ enabled: data.gestureEnabled || false });
    });
    return true;
  }

  if (message.type === 'TOGGLE_GESTURE') {
    chrome.storage.sync.get(['gestureEnabled'], (data) => {
      const newState = !data.gestureEnabled;
      chrome.storage.sync.set({ gestureEnabled: newState }, () => {
        broadcastGestureState(newState);
        sendResponse({ enabled: newState });
      });
    });
    return true;
  }

  if (message.type === 'UPDATE_SETTINGS') {
    const settings = message.settings || {};
    chrome.storage.sync.set(settings, () => {
      sendResponse({ success: true });
    });
    return true;
  }
});
