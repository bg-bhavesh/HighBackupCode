// Content Script - injected into every webpage
(function () {
  if (window.__gestureExtensionLoaded) return;
  window.__gestureExtensionLoaded = true;

  const SETTINGS_DEFAULTS = {
    gestureEnabled: false,
    scrollSensitivity: 12,
    zoomSensitivity: 4
  };

  let gestureSystem = null;
  let startupInProgress = false;
  let desiredEnabled = false;

  function ext(path) {
    return chrome.runtime.getURL(path);
  }

  function setHandsAssetBase() {
    window.__gestureHandsAssetBase = ext('vendor/mediapipe/hands');
  }

  function verifyDependencies() {
    const missing = [];
    if (typeof window.Camera !== 'function') missing.push('Camera');
    if (typeof window.Hands !== 'function') missing.push('Hands');
    if (typeof window.GestureSystem !== 'function') missing.push('GestureSystem');
    if (missing.length > 0) {
      throw new Error(`Missing dependencies: ${missing.join(', ')}`);
    }
  }

  function getStoredSettings() {
    return new Promise((resolve) => {
      chrome.storage.sync.get(
        ['gestureEnabled', 'scrollSensitivity', 'zoomSensitivity'],
        (data) => {
          resolve({
            ...SETTINGS_DEFAULTS,
            ...data
          });
        }
      );
    });
  }

  function normalizeSettings(settings) {
    const scroll = Number(settings.scrollSensitivity);
    const zoom = Number(settings.zoomSensitivity);

    const scrollSensitivity = Number.isFinite(scroll)
      ? Math.min(25, Math.max(2, scroll))
      : SETTINGS_DEFAULTS.scrollSensitivity;

    const zoomUiValue = Number.isFinite(zoom)
      ? Math.min(10, Math.max(1, zoom))
      : SETTINGS_DEFAULTS.zoomSensitivity;

    return {
      ...settings,
      scrollSensitivity,
      zoomSensitivity: zoomUiValue
    };
  }

  function applySettingsToConfig(settings) {
    if (!window.GestureConfig) return;
    const normalized = normalizeSettings(settings);
    window.GestureConfig.scroll.sensitivity = normalized.scrollSensitivity;
    window.GestureConfig.zoom.sensitivity = normalized.zoomSensitivity / 100;
  }

  async function refreshRuntimeSettings() {
    const settings = await getStoredSettings();
    applySettingsToConfig(settings);
  }

  async function startGestureSystem() {
    if (gestureSystem || startupInProgress) return;
    startupInProgress = true;

    try {
      setHandsAssetBase();
      verifyDependencies();
      const settings = await getStoredSettings();
      applySettingsToConfig(settings);

      const system = new window.GestureSystem();
      await system.start();
      if (!desiredEnabled) {
        system.stop();
        return;
      }

      gestureSystem = system;
      console.log('[Gesture Extension] Started successfully.');
    } catch (err) {
      gestureSystem = null;
      console.error('[Gesture Extension] Startup error:', err);
    } finally {
      startupInProgress = false;
    }
  }

  function stopGestureSystem() {
    if (!gestureSystem) return;
    gestureSystem.stop();
    gestureSystem = null;
    console.log('[Gesture Extension] Stopped.');
  }

  chrome.storage.sync.get(['gestureEnabled'], (data) => {
    desiredEnabled = !!data.gestureEnabled;
    if (desiredEnabled) startGestureSystem();
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'sync') return;

    if (changes.scrollSensitivity || changes.zoomSensitivity) {
      refreshRuntimeSettings();
    }

    if (changes.gestureEnabled) {
      desiredEnabled = !!changes.gestureEnabled.newValue;
      if (desiredEnabled) startGestureSystem();
      else stopGestureSystem();
    }
  });

  chrome.runtime.onMessage.addListener((message) => {
    if (message.type !== 'GESTURE_STATE_CHANGED') return;
    desiredEnabled = !!message.enabled;
    if (desiredEnabled) startGestureSystem();
    else stopGestureSystem();
  });
})();
