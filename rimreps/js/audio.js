// Guarded procedural Web Audio + vibration for Safari iOS & Android WebView
window.RRAudio = (function() {
  let ctx = null;
  let enabled = true;
  let vibEnabled = true;

  function ensure() {
    if (!enabled) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') {
        const p = ctx.resume();
        if (p && p.catch) p.catch(() => {});
      }
      return ctx;
    } catch (e) {
      return null;
    }
  }

  function tone(freq, dur, type, vol, delay) {
    const c = ensure();
    if (!c) return;
    try {
      const t0 = c.currentTime + (delay || 0);
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type || 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(vol || 0.16, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (e) {}
  }

  function vibrate(ms) {
    if (!vibEnabled) return;
    try {
      if (window.PSAndroid && typeof window.PSAndroid.vibrate === 'function') {
        window.PSAndroid.vibrate(ms);
        return;
      }
      if (navigator && typeof navigator.vibrate === 'function') {
        navigator.vibrate(ms);
      }
    } catch (e) {}
  }

  return {
    unlock() { ensure(); },
    setEnabled(v) { enabled = !!v; },
    setVibration(v) { vibEnabled = !!v; },
    isEnabled() { return enabled; },
    isVibration() { return vibEnabled; },
    tap() { tone(520, 0.055, 'sine', 0.08); vibrate(10); },
    tick() { tone(660, 0.08, 'triangle', 0.13); vibrate(15); },
    startWork() {
      tone(523.25, 0.11, 'triangle', 0.16, 0);
      tone(783.99, 0.18, 'triangle', 0.18, 0.11);
      vibrate(35);
    },
    restChime() {
      tone(587.33, 0.12, 'sine', 0.14, 0);
      tone(440, 0.2, 'sine', 0.12, 0.12);
      vibrate(25);
    },
    finishFanfare() {
      tone(523.25, 0.12, 'triangle', 0.16, 0);
      tone(659.25, 0.12, 'triangle', 0.16, 0.11);
      tone(783.99, 0.14, 'triangle', 0.17, 0.22);
      tone(1046.5, 0.32, 'triangle', 0.2, 0.34);
      vibrate(80);
    }
  };
})();
