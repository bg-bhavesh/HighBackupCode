// Overlay Canvas — renders webcam preview + hand skeleton
window.OverlayCanvas = class OverlayCanvas {
  constructor() {
    this.container = null;
    this.canvas    = null;
    this.ctx       = null;
    this.video     = null;
    this.raf       = null;
    this.latest    = null;

    // MediaPipe hand bone connections
    this.BONES = [
      [0,1],[1,2],[2,3],[3,4],
      [0,5],[5,6],[6,7],[7,8],
      [0,9],[9,10],[10,11],[11,12],
      [0,13],[13,14],[14,15],[15,16],
      [0,17],[17,18],[18,19],[19,20],
      [5,9],[9,13],[13,17]
    ];
    this.TIPS = new Set([4,8,12,16,20]);
  }

  mount() {
    this.container = document.createElement('div');
    this.container.id = '__gesture_overlay__';

    this.canvas = document.createElement('canvas');
    this.canvas.id = '__gesture_canvas__';
    this.canvas.width  = 240;
    this.canvas.height = 180;
    this.ctx = this.canvas.getContext('2d');

    this.container.appendChild(this.canvas);
    document.body.appendChild(this.container);
    this._loop();
  }

  setVideo(v)          { this.video  = v; }
  drawLandmarks(res)   { this.latest = res; }

  _loop() {
    this.raf = requestAnimationFrame(() => this._loop());
    const { ctx, canvas: { width: W, height: H } } = this;
    ctx.clearRect(0, 0, W, H);

    // Draw video feed (mirrored via CSS)
    if (this.video && this.video.readyState >= 2) {
      ctx.save();
      ctx.scale(-1, 1);
      ctx.drawImage(this.video, -W, 0, W, H);
      ctx.restore();
    } else {
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,0.15)';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Waiting for camera...', W/2, H/2);
    }

    // Draw skeleton
    if (this.latest?.multiHandLandmarks) {
      for (const hand of this.latest.multiHandLandmarks) {
        this._bones(ctx, hand, W, H);
        this._dots(ctx, hand, W, H);
      }
    }
  }

  _bones(ctx, lm, W, H) {
    ctx.strokeStyle = 'rgba(74,222,128,0.75)';
    ctx.lineWidth   = 1.5;
    ctx.beginPath();
    for (const [a,b] of this.BONES) {
      ctx.moveTo((1-lm[a].x)*W, lm[a].y*H);
      ctx.lineTo((1-lm[b].x)*W, lm[b].y*H);
    }
    ctx.stroke();
  }

  _dots(ctx, lm, W, H) {
    for (let i = 0; i < lm.length; i++) {
      const tip = this.TIPS.has(i);
      ctx.beginPath();
      ctx.arc((1-lm[i].x)*W, lm[i].y*H, tip ? 4 : 2.5, 0, Math.PI*2);
      ctx.fillStyle = tip ? '#facc15' : '#ffffff';
      ctx.fill();
    }
  }

  unmount() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.container?.parentNode?.removeChild(this.container);
  }
};
