// Hand Tracker — wraps MediaPipe Hands + Camera
window.HandTracker = class HandTracker {
  constructor(onResults) {
    this.onResults = onResults;
    this.hands = null;
    this.camera = null;
    this.videoEl = null;
    this.running = false;
  }

  async init() {
    // Hidden video element
    this.videoEl = document.createElement('video');
    this.videoEl.id = '__gesture_video__';
    this.videoEl.setAttribute('playsinline', '');
    this.videoEl.style.cssText = `
      position: fixed; width: 1px; height: 1px;
      opacity: 0; pointer-events: none;
      top: 0; left: 0; z-index: -999;
    `;
    document.body.appendChild(this.videoEl);

    // MediaPipe Hands - files served from local extension bundle
    const handsAssetBase = window.__gestureHandsAssetBase;
    if (!handsAssetBase) {
      throw new Error('MediaPipe hands asset base is missing.');
    }

    this.hands = new Hands({
      locateFile: (file) => `${handsAssetBase}/${file}`
    });

    this.hands.setOptions({
      maxNumHands:              GestureConfig.mediapipe.maxNumHands,
      modelComplexity:          GestureConfig.mediapipe.modelComplexity,
      minDetectionConfidence:   GestureConfig.mediapipe.minDetectionConfidence,
      minTrackingConfidence:    GestureConfig.mediapipe.minTrackingConfidence
    });

    this.hands.onResults((results) => {
      if (this.running && this.onResults) this.onResults(results);
    });

    // Camera utility
    this.camera = new Camera(this.videoEl, {
      onFrame: async () => {
        if (this.running && this.hands) {
          await this.hands.send({ image: this.videoEl });
        }
      },
      width: 640,
      height: 480
    });

    this.running = true;
    await this.camera.start();
    console.log('[HandTracker] Camera running.');
  }

  getVideoElement() { return this.videoEl; }

  stop() {
    this.running = false;
    try { if (this.camera) this.camera.stop(); } catch(e){}
    try { if (this.hands) this.hands.close(); } catch(e){}
    if (this.videoEl && this.videoEl.parentNode)
      this.videoEl.parentNode.removeChild(this.videoEl);
    this.camera = null;
    this.hands = null;
    this.videoEl = null;
  }
};
