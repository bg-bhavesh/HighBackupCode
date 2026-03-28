// Action Mapper — converts gestures into real browser actions
window.ActionMapper = class ActionMapper {
  constructor() {
    this.currentZoom  = 1.0;
    this.lastGesture  = 'none';
    this.frameCount   = 0;
  }

  execute(gesture) {
    const { name, data } = gesture;
    if (name === this.lastGesture) { this.frameCount++; }
    else { this.frameCount = 0; this.lastGesture = name; }

    switch (name) {
      case 'scroll':      this._scroll(data);      break;
      case 'swipe_left':  this._back();            break;
      case 'swipe_right': this._forward();         break;
      case 'pinch_close': this._zoomIn();          break;
      case 'open_hand':   this._resetZoom();       break;
    }
    return name;
  }

  _scroll(data) {
    const amount = data.dy * window.innerHeight * GestureConfig.scroll.sensitivity;
    window.scrollBy({ top: amount, behavior: 'auto' });
  }

  _back() {
    if (this.frameCount === 0) window.history.back();
  }

  _forward() {
    if (this.frameCount === 0) window.history.forward();
  }

  _zoomIn() {
    this.currentZoom = Math.min(GestureConfig.zoom.max,
      this.currentZoom + GestureConfig.zoom.sensitivity);
    this._applyZoom();
  }

  _resetZoom() {
    if (this.frameCount === 0) {
      this.currentZoom = 1.0;
      this._applyZoom();
    }
  }

  _applyZoom() {
    document.body.style.transform = `scale(${this.currentZoom})`;
    document.body.style.transformOrigin = 'top center';
  }

  reset() {
    this.currentZoom = 1.0;
    document.body.style.transform = '';
    document.body.style.transformOrigin = '';
  }
};
