function playHazardSound(id) {
  if (!soundOn) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const now = audioCtx.currentTime;

  if (id === "door") {
    // Classic DIN-DON doorbell (E5 -> C5)
    [659.25, 523.25].forEach((freq, idx) => {
      const t = now + idx * 0.24;
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.18, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      o.connect(g); g.connect(audioCtx.destination); o.start(t); o.stop(t + 0.44);
    });
  } else if (id === "phone") {
    // Double vintage telephone ring (DRIN-DRIN)
    [0, 0.22].forEach(offset => {
      const t = now + offset;
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = "triangle"; o.frequency.setValueAtTime(920, t);
      o.frequency.setValueAtTime(1120, t + 0.04);
      o.frequency.setValueAtTime(920, t + 0.08);
      o.frequency.setValueAtTime(1120, t + 0.12);
      g.gain.setValueAtTime(0.14, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      o.connect(g); g.connect(audioCtx.destination); o.start(t); o.stop(t + 0.17);
    });
  } else if (id === "cat") {
    // Cute "MIAO" pitch envelope
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(420, now);
    o.frequency.exponentialRampToValueAtTime(760, now + 0.16);
    o.frequency.exponentialRampToValueAtTime(340, now + 0.46);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    o.connect(g); g.connect(audioCtx.destination); o.start(now); o.stop(now + 0.5);
  } else if (id === "dog") {
    // Double "BAU-BAU" bark
    [0, 0.19].forEach(offset => {
      const t = now + offset;
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(185, t);
      o.frequency.exponentialRampToValueAtTime(310, t + 0.04);
      o.frequency.exponentialRampToValueAtTime(135, t + 0.13);
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      o.connect(g); g.connect(audioCtx.destination); o.start(t); o.stop(t + 0.15);
    });
  } else if (id === "pot") {
    // Boiling water bubbles (bloop-bloop-blop)
    [0, 0.11, 0.21, 0.32].forEach((offset, i) => {
      const t = now + offset;
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = "sine";
      const base = 260 + (i % 3) * 75;
      o.frequency.setValueAtTime(base, t);
      o.frequency.exponentialRampToValueAtTime(base * 2.1, t + 0.08);
      g.gain.setValueAtTime(0.14, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      o.connect(g); g.connect(audioCtx.destination); o.start(t); o.stop(t + 0.1);
    });
  } else if (id === "baby") {
    // Baby crying "UÈÈ-UÈÈ"
    [0, 0.34].forEach(offset => {
      const t = now + offset;
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(520, t);
      o.frequency.linearRampToValueAtTime(610, t + 0.12);
      o.frequency.linearRampToValueAtTime(460, t + 0.28);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.09, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.29);
      o.connect(g); g.connect(audioCtx.destination); o.start(t); o.stop(t + 0.3);
    });
  }
}

// Washing machine spin + soapy foam fizz sound
const origPlayHazard = playHazardSound;
playHazardSound = function(id) {
  if (id === "washer") {
    if (!soundOn) return;
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    // Spin rumble + soapy fizz pops
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = "triangle"; o.frequency.setValueAtTime(110, now);
    o.frequency.linearRampToValueAtTime(220, now + 0.35);
    g.gain.setValueAtTime(0.14, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    o.connect(g); g.connect(audioCtx.destination); o.start(now); o.stop(now + 0.4);
    [0.12, 0.24, 0.36].forEach((off, i) => {
      const b = audioCtx.createOscillator(), bg = audioCtx.createGain();
      b.type = "sine"; b.frequency.setValueAtTime(480 + i * 140, now + off);
      b.frequency.exponentialRampToValueAtTime(980, now + off + 0.07);
      bg.gain.setValueAtTime(0.11, now + off); bg.gain.exponentialRampToValueAtTime(0.001, now + off + 0.08);
      b.connect(bg); bg.connect(audioCtx.destination); b.start(now + off); b.stop(now + off + 0.09);
    });
    return;
  }
  origPlayHazard(id);
};
