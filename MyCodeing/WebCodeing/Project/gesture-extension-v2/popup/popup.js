const toggle     = document.getElementById('toggleGesture');
const dot        = document.getElementById('dot');
const statusText = document.getElementById('statusText');
const scrollEl   = document.getElementById('scrollSpeed');
const scrollVal  = document.getElementById('scrollVal');
const zoomEl     = document.getElementById('zoomSpeed');
const zoomVal    = document.getElementById('zoomVal');

function saveSettings(settings) {
  chrome.runtime.sendMessage({ type: 'UPDATE_SETTINGS', settings }, (res) => {
    if (chrome.runtime.lastError || !res?.success) {
      // Fallback in case service worker is unavailable.
      chrome.storage.sync.set(settings);
    }
  });
}

// Load saved settings
chrome.storage.sync.get(
  ['gestureEnabled','scrollSensitivity','zoomSensitivity'],
  (d) => {
    toggle.checked  = !!d.gestureEnabled;
    scrollEl.value  = d.scrollSensitivity || 12;
    scrollVal.textContent = scrollEl.value;
    zoomEl.value    = d.zoomSensitivity || 4;
    zoomVal.textContent   = zoomEl.value;
    setStatus(!!d.gestureEnabled);
  }
);

toggle.addEventListener('change', () => {
  chrome.runtime.sendMessage({ type: 'TOGGLE_GESTURE' }, (res) => {
    if (chrome.runtime.lastError || !res) {
      const enabled = !!toggle.checked;
      chrome.storage.sync.set({ gestureEnabled: enabled });
      setStatus(enabled);
      return;
    }
    toggle.checked = !!res.enabled;
    setStatus(!!res.enabled);
  });
});

scrollEl.addEventListener('input', () => {
  scrollVal.textContent = scrollEl.value;
  saveSettings({ scrollSensitivity: +scrollEl.value });
});

zoomEl.addEventListener('input', () => {
  zoomVal.textContent = zoomEl.value;
  saveSettings({ zoomSensitivity: +zoomEl.value });
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== 'sync') return;

  if (changes.gestureEnabled) {
    toggle.checked = !!changes.gestureEnabled.newValue;
    setStatus(!!changes.gestureEnabled.newValue);
  }

  if (changes.scrollSensitivity) {
    scrollEl.value = String(changes.scrollSensitivity.newValue);
    scrollVal.textContent = scrollEl.value;
  }

  if (changes.zoomSensitivity) {
    zoomEl.value = String(changes.zoomSensitivity.newValue);
    zoomVal.textContent = zoomEl.value;
  }
});

function setStatus(on) {
  dot.className = on ? 'dot active' : 'dot';
  statusText.textContent = on
    ? 'Active — show hand to camera'
    : 'Inactive — toggle to start';
}
