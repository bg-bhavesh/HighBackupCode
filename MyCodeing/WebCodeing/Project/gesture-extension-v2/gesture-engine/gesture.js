// Gesture Recognizer — classifies hand pose from MediaPipe landmarks
window.GestureRecognizer = class GestureRecognizer {
  constructor() {
    this.prevLandmarks = null;
    this.swipeCooldown = 0;
  }

  recognise(multiHandLandmarks) {
    if (!multiHandLandmarks || multiHandLandmarks.length === 0) {
      this.prevLandmarks = null;
      return { name: 'none', data: {} };
    }
    const lm = multiHandLandmarks[0];
    const result = this._classify(lm);
    this.prevLandmarks = lm;
    return result;
  }

  _classify(lm) {
    const fingers  = this._extendedFingers(lm);
    const count    = fingers.filter(Boolean).length;
    const pinchD   = this._dist(lm[4], lm[8]);
    const now      = Date.now();

    // PINCH — thumb + index close
    if (pinchD < GestureConfig.pinch.closeThreshold) {
      return { name: 'pinch_close', data: { distance: pinchD } };
    }

    // TWO-FINGER SCROLL — index + middle extended only
    if (fingers[1] && fingers[2] && !fingers[3] && !fingers[4]) {
      const delta = this._midpointDelta(lm, [8, 12]);
      if (Math.abs(delta.y) > GestureConfig.scroll.deadzone) {
        return { name: 'scroll', data: { dy: delta.y, dx: delta.x } };
      }
    }

    // SWIPE — 4+ fingers, horizontal movement
    if (count >= 4 && this.prevLandmarks && now > this.swipeCooldown) {
      const dx = lm[0].x - this.prevLandmarks[0].x;
      if (Math.abs(dx) > GestureConfig.swipe.threshold) {
        this.swipeCooldown = now + GestureConfig.swipe.cooldown;
        return { name: dx > 0 ? 'swipe_right' : 'swipe_left', data: { dx } };
      }
    }

    // OPEN HAND — all 5 fingers
    if (count === 5) return { name: 'open_hand', data: {} };

    // POINT — index only
    if (fingers[1] && !fingers[2] && !fingers[3] && !fingers[4]) {
      return { name: 'point', data: { x: lm[8].x, y: lm[8].y } };
    }

    // FIST — no fingers
    if (count === 0) return { name: 'fist', data: {} };

    return { name: 'unknown', data: { count } };
  }

  // [thumb, index, middle, ring, pinky]
  _extendedFingers(lm) {
    return [
      this._dist(lm[4], lm[2]) > 0.05,   // thumb: tip vs base
      lm[8].y  < lm[6].y,                 // index tip above pip
      lm[12].y < lm[10].y,
      lm[16].y < lm[14].y,
      lm[20].y < lm[18].y
    ];
  }

  _dist(a, b) {
    return Math.sqrt((a.x-b.x)**2 + (a.y-b.y)**2);
  }

  _midpointDelta(lm, indices) {
    if (!this.prevLandmarks) return { x: 0, y: 0 };
    const cx = indices.reduce((s,i) => s + lm[i].x, 0) / indices.length;
    const cy = indices.reduce((s,i) => s + lm[i].y, 0) / indices.length;
    const px = indices.reduce((s,i) => s + this.prevLandmarks[i].x, 0) / indices.length;
    const py = indices.reduce((s,i) => s + this.prevLandmarks[i].y, 0) / indices.length;
    return { x: cx - px, y: cy - py };
  }
};
