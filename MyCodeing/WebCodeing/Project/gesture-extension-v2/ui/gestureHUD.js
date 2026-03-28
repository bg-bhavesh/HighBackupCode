// Gesture HUD — shows current gesture name on screen
window.GestureHUD = class GestureHUD {
  constructor() {
    this.el       = null;
    this.dot      = null;
    this.timer    = null;
    this.labels   = {
      none:        'Show your hand',
      open_hand:   'Open hand — zoom reset',
      fist:        'Fist',
      point:       'Pointing',
      scroll:      'Scrolling',
      pinch_close: 'Pinch — zoom in',
      swipe_left:  'Swipe left — back',
      swipe_right: 'Swipe right — forward',
      unknown:     'Unknown gesture'
    };
  }

  mount() {
    this.el = document.createElement('div');
    this.el.id = '__gesture_hud__';
    this.el.innerHTML = 'Gesture control <span class="g-label">ON</span>';
    document.body.appendChild(this.el);

    this.dot = document.createElement('div');
    this.dot.id = '__gesture_dot__';
    document.body.appendChild(this.dot);
  }

  update(name) {
    if (!this.el) return;
    const label = this.labels[name] || name;
    this.el.className = '';
    this.el.innerHTML = `Gesture: <span class="g-label">${label}</span>`;
    clearTimeout(this.timer);
    if (name === 'none' || name === 'unknown') {
      this.timer = setTimeout(() => this.el?.classList.add('g-hidden'), 2500);
    }
  }

  show(msg, type = 'info') {
    if (!this.el) return;
    this.el.className = type === 'error' ? 'g-error' : 'g-info';
    this.el.innerHTML = msg;
  }

  unmount() {
    clearTimeout(this.timer);
    this.el?.parentNode?.removeChild(this.el);
    this.dot?.parentNode?.removeChild(this.dot);
  }
};
