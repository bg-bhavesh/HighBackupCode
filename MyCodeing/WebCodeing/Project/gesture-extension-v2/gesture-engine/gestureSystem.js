// GestureSystem — ties everything together
window.GestureSystem = class GestureSystem {
  constructor() {
    this.tracker    = null;
    this.recognizer = new GestureRecognizer();
    this.mapper     = new ActionMapper();
    this.canvasUI   = null;
    this.hud        = null;
    this.running    = false;
  }

  async start() {
    if (this.running) return;
    this.running = true;

    this.canvasUI = new OverlayCanvas();
    this.canvasUI.mount();

    this.hud = new GestureHUD();
    this.hud.mount();
    this.hud.show('Starting camera...', 'info');

    this.tracker = new HandTracker((results) => this._onResults(results));

    try {
      await this.tracker.init();
      const video = this.tracker.getVideoElement();
      if (video) this.canvasUI.setVideo(video);
      this.hud.update('none');
    } catch (err) {
      console.error('[GestureSystem] Camera error:', err);
      if (this.tracker)  { this.tracker.stop();      this.tracker  = null; }
      if (this.canvasUI) { this.canvasUI.unmount();   this.canvasUI = null; }
      if (this.hud)      { this.hud.unmount();        this.hud      = null; }
      this.running = false;
      this.mapper.reset();
      throw err;
    }
  }

  _onResults(results) {
    if (!this.running) return;
    this.canvasUI.drawLandmarks(results);
    const gesture   = this.recognizer.recognise(results.multiHandLandmarks);
    this.mapper.execute(gesture);
    this.hud.update(gesture.name);
  }

  stop() {
    this.running = false;
    if (this.tracker)  { this.tracker.stop();      this.tracker  = null; }
    if (this.canvasUI) { this.canvasUI.unmount();   this.canvasUI = null; }
    if (this.hud)      { this.hud.unmount();        this.hud      = null; }
    this.mapper.reset();
  }
};
