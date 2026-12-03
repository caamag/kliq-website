/** Som de "clique" sintetizado com Web Audio (sem arquivo de áudio). */
let ctx: AudioContext | null = null

export function primeAudio() {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!ctx) ctx = new AC()
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {})
  } catch { /* sem áudio */ }
}

export function playClick() {
  if (!ctx || ctx.state !== 'running') return false
  const t = ctx.currentTime + 0.005
  const out = ctx.createGain()
  out.gain.value = 0.55
  out.connect(ctx.destination)

  // dois estalos curtos de ruído filtrado: "k-lick"
  const burst = (at: number, freq: number, gain: number, len: number) => {
    const buf = ctx!.createBuffer(1, Math.ceil(ctx!.sampleRate * len), ctx!.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 4)
    const src = ctx!.createBufferSource(); src.buffer = buf
    const bp = ctx!.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = 1.4
    const g = ctx!.createGain(); g.gain.value = gain
    src.connect(bp).connect(g).connect(out); src.start(at)
  }
  burst(t, 5200, 0.7, 0.012)
  burst(t + 0.028, 2600, 1, 0.03)

  // "corpo" grave do encaixe
  const osc = ctx.createOscillator(); osc.type = 'sine'
  osc.frequency.setValueAtTime(220, t + 0.028)
  osc.frequency.exponentialRampToValueAtTime(70, t + 0.12)
  const og = ctx.createGain()
  og.gain.setValueAtTime(0.0001, t + 0.028)
  og.gain.exponentialRampToValueAtTime(0.6, t + 0.034)
  og.gain.exponentialRampToValueAtTime(0.0001, t + 0.14)
  osc.connect(og).connect(out); osc.start(t + 0.028); osc.stop(t + 0.16)
  return true
}
