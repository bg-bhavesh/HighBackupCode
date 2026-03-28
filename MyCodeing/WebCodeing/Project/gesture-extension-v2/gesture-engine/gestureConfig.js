// Gesture Configuration — all tunable settings
window.GestureConfig = {
  scroll: {
    sensitivity: 12,
    deadzone: 0.03,
    smoothing: 0.6
  },
  zoom: {
    sensitivity: 0.05,
    min: 0.5,
    max: 3.0
  },
  swipe: {
    threshold: 0.20,
    cooldown: 1200
  },
  pinch: {
    closeThreshold: 0.07,
    openThreshold: 0.14
  },
  mediapipe: {
    maxNumHands: 1,
    modelComplexity: 1,
    minDetectionConfidence: 0.7,
    minTrackingConfidence: 0.6
  },
  overlay: {
    width: 240,
    height: 180
  }
};
