// Lightweight Web Audio API sound synthesizer for tactile RPG interactions

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/** Crisp parchment paper-flip rustle when opening or turning between secret letters */
export function playPaperFlipSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const dur = 0.13;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.45;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(2800, now + dur);
    filter.Q.value = 1.1;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + dur);
  } catch {
    // Audio playback is optional
  }
}

/** Tactile paper-flip followed by a bright crystalline "ting!" chime on collecting a new Secret Letter */
export function playSecretLetterCollectSound(): void {
  try {
    playPaperFlipSound();
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + 0.04;
    // Bright uplifting chime notes (E5 -> G#5 -> B5 -> E6)
    const freqs = [659.25, 830.61, 987.77, 1318.51];

    freqs.forEach((freq, idx) => {
      const start = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = idx === freqs.length - 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(idx === freqs.length - 1 ? 0.2 : 0.14, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + (idx === freqs.length - 1 ? 0.55 : 0.28));

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.6);
    });
  } catch {
    // Audio playback is optional
  }
}

/** Short pleasant two-note chime for solving a puzzle or picking the right solution */
export function playSuccessChimeSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    [523.25, 783.99].forEach((freq, idx) => {
      const start = now + idx * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.15, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.32);
    });
  } catch {
    // Audio playback is optional
  }
}

/** Crisp tactile click + sparkle ping whenever clicking a Secret Letter box or tab */
export function playMailboxClickSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Soft wooden latch tap + light sparkle overtone
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(420, now);
    osc1.frequency.exponentialRampToValueAtTime(760, now + 0.06);
    gain1.gain.setValueAtTime(0.14, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.09);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(1174.66, now + 0.025);
    gain2.gain.setValueAtTime(0.08, now + 0.025);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.025);
    osc2.stop(now + 0.17);
  } catch {
    // Audio playback is optional
  }
}

/** Triumphant victory fanfare + festive firework pops when all 5 Secret Letters are collected */
export function playAllLettersVictorySound(): void {
  try {
    playPaperFlipSound();
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + 0.05;
    // Joyful fanfare arpeggio: C5 -> E5 -> G5 -> C6 -> E6 -> G6
    const notes = [
      { f: 523.25, t: 0, d: 0.18 },
      { f: 659.25, t: 0.09, d: 0.18 },
      { f: 783.99, t: 0.18, d: 0.2 },
      { f: 1046.5, t: 0.28, d: 0.35 },
      { f: 1318.51, t: 0.42, d: 0.35 },
      { f: 1567.98, t: 0.56, d: 0.65 },
    ];

    notes.forEach((n) => {
      const start = now + n.t;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.18, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + n.d);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + n.d + 0.04);
    });

    // Soft festive firework pops
    [0.35, 0.75, 1.15].forEach((offset) => {
      const start = now + offset;
      const dur = 0.16;
      const bufSize = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufSize, 2);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1100;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.16, start);
      g.gain.exponentialRampToValueAtTime(0.001, start + dur);
      src.connect(filter);
      filter.connect(g);
      g.connect(ctx.destination);
      src.start(start);
      src.stop(start + dur);
    });
  } catch {
    // Audio playback is optional
  }
}

/** Soft low tap when selecting a wrong non-acid item */
export function playErrorTapSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.16);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  } catch {
    // Audio playback is optional
  }
}

/** Cozy cafe brass entrance chime when a guest walks through Bà Natri's door */
export function playDoorChimeSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    [783.99, 987.77, 1174.66].forEach((freq, idx) => {
      const start = now + idx * 0.09;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.12, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  } catch {
    // Audio playback is optional
  }
}

/** Refreshing ice clink, bubbly straw sip, and sweet chime when serving/drinking the strawberry drink */
export function playStrawberryDrinkSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Crisp ice-cube clink in glass
    [1864.66, 2349.32].forEach((freq, idx) => {
      const start = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.18);
    });

    // 2. Smooth refreshing liquid sip bubbles (filtered upward glide + bubble pops)
    const sipStart = now + 0.14;
    const sipOsc = ctx.createOscillator();
    const sipGain = ctx.createGain();
    sipOsc.type = 'sine';
    sipOsc.frequency.setValueAtTime(310, sipStart);
    sipOsc.frequency.exponentialRampToValueAtTime(640, sipStart + 0.16);
    sipOsc.frequency.exponentialRampToValueAtTime(460, sipStart + 0.3);
    sipGain.gain.setValueAtTime(0.001, sipStart);
    sipGain.gain.linearRampToValueAtTime(0.13, sipStart + 0.04);
    sipGain.gain.exponentialRampToValueAtTime(0.001, sipStart + 0.32);
    sipOsc.connect(sipGain);
    sipGain.connect(ctx.destination);
    sipOsc.start(sipStart);
    sipOsc.stop(sipStart + 0.34);

    // 3. Sweet strawberry chime finish
    [783.99, 1046.5].forEach((freq, idx) => {
      const start = now + 0.38 + idx * 0.07;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.1, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.32);
    });
  } catch {
    // Audio playback is optional
  }
}

/** Radiant parchment flutter + warm glowing harp shimmer whenever a knowledge letter panel appears */
export function playKnowledgeLetterAppearSound(): void {
  try {
    playPaperFlipSound();
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + 0.03;
    // Warm radiant D-major shimmer chord matching the golden-emerald glow
    const shimmer = [587.33, 739.99, 880.0, 1174.66, 1479.98];
    shimmer.forEach((freq, idx) => {
      const start = now + idx * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0008, start);
      gain.gain.linearRampToValueAtTime(0.095, start + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0006, start + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.44);
    });
  } catch {
    // Audio playback is optional
  }
}

/** Gentle soothing fizz effervescence + calming sip tone when drinking NaHCO3 medicine */
export function playMedicineSipSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const fizzDur = 0.42;
    const bufSize = Math.floor(ctx.sampleRate * fizzDur);
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      const env = Math.sin((i / bufSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.28;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(4200, now + fizzDur);
    filter.Q.value = 1.6;
    const fizzGain = ctx.createGain();
    fizzGain.gain.setValueAtTime(0.001, now);
    fizzGain.gain.linearRampToValueAtTime(0.16, now + 0.08);
    fizzGain.gain.exponentialRampToValueAtTime(0.001, now + fizzDur);
    noise.connect(filter);
    filter.connect(fizzGain);
    fizzGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + fizzDur);

    [440, 523.25].forEach((freq, idx) => {
      const start = now + 0.18 + idx * 0.1;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.12, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  } catch {
    // Audio playback is optional
  }
}

/** Warm double-heartbeat thump + celebratory major chime when the girl recovers completely */
export function playRecoveryCelebrationSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Gentle double-heartbeat thump
    [0, 0.16].forEach((offset, idx) => {
      const start = now + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(idx === 0 ? 115 : 132, start);
      osc.frequency.exponentialRampToValueAtTime(64, start + 0.11);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.22, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.13);
    });

    // Bright joyful recovery chord arpeggio
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((freq, idx) => {
      const start = now + 0.28 + idx * 0.07;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.15, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.48);
    });
  } catch {
    // Audio playback is optional
  }
}

/** Liquid droplet plinks followed by brisk CO2/H2 fizzing effervescence for interactive acid experiments */
export function playAcidDropFizzSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Two crisp liquid droplet plinks into water/kettle
    [0, 0.22].forEach((offset, idx) => {
      const start = now + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(idx === 0 ? 520 : 610, start);
      osc.frequency.exponentialRampToValueAtTime(idx === 0 ? 1180 : 1340, start + 0.09);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.13);
    });

    // 2. Brisk effervescent CO2 bubble fizz
    const fizzStart = now + 0.28;
    const fizzDur = 1.25;
    const bufSize = Math.floor(ctx.sampleRate * fizzDur);
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      const progress = i / bufSize;
      const env = Math.sin(progress * Math.PI) * (1 - progress * 0.35);
      const pop = Math.random() > 0.96 ? 1.8 : 0.7;
      data[i] = (Math.random() * 2 - 1) * env * 0.26 * pop;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2400, fizzStart);
    filter.frequency.exponentialRampToValueAtTime(4800, fizzStart + fizzDur);
    filter.Q.value = 1.3;

    const fizzGain = ctx.createGain();
    fizzGain.gain.setValueAtTime(0.001, fizzStart);
    fizzGain.gain.linearRampToValueAtTime(0.2, fizzStart + 0.12);
    fizzGain.gain.exponentialRampToValueAtTime(0.001, fizzStart + fizzDur);

    noise.connect(filter);
    filter.connect(fizzGain);
    fizzGain.connect(ctx.destination);
    noise.start(fizzStart);
    noise.stop(fizzStart + fizzDur);
  } catch {
    // Audio playback is optional
  }
}

