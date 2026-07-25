let sharedCtx: AudioContext | null = null

export function getAudioContext() {
  if (!sharedCtx) {
    sharedCtx = new AudioContext()
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume()
  }
  return sharedCtx
}

export type SynthKind =
  | 'sword'
  | 'coin'
  | 'footstep'
  | 'whoosh'
  | 'door'
  | 'rain'
  | 'click'
  | 'laser'

export function playSynth(kind: SynthKind, when = 0) {
  const ctx = getAudioContext()
  const t = ctx.currentTime + when
  const out = ctx.createGain()
  out.connect(ctx.destination)

  switch (kind) {
    case 'sword': {
      const n = ctx.createBufferSource()
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.25, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.05))
      }
      n.buffer = buffer
      const bp = ctx.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.value = 2200
      bp.Q.value = 2
      out.gain.setValueAtTime(0.5, t)
      out.gain.exponentialRampToValueAtTime(0.001, t + 0.25)
      n.connect(bp).connect(out)
      n.start(t)
      break
    }
    case 'coin': {
      const o = ctx.createOscillator()
      o.type = 'square'
      o.frequency.setValueAtTime(980, t)
      o.frequency.exponentialRampToValueAtTime(1400, t + 0.08)
      out.gain.setValueAtTime(0.15, t)
      out.gain.exponentialRampToValueAtTime(0.001, t + 0.25)
      o.connect(out)
      o.start(t)
      o.stop(t + 0.26)
      break
    }
    case 'footstep': {
      const n = ctx.createBufferSource()
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.12, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.02))
      }
      n.buffer = buffer
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 400
      out.gain.value = 0.5
      n.connect(lp).connect(out)
      n.start(t)
      break
    }
    case 'whoosh': {
      const n = ctx.createBufferSource()
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) {
        const env = Math.sin((i / data.length) * Math.PI)
        data[i] = (Math.random() * 2 - 1) * env
      }
      n.buffer = buffer
      const bp = ctx.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.setValueAtTime(200, t)
      bp.frequency.exponentialRampToValueAtTime(3000, t + 0.4)
      out.gain.value = 0.35
      n.connect(bp).connect(out)
      n.start(t)
      break
    }
    case 'door': {
      const o = ctx.createOscillator()
      o.type = 'triangle'
      o.frequency.setValueAtTime(90, t)
      o.frequency.exponentialRampToValueAtTime(40, t + 0.4)
      out.gain.setValueAtTime(0.4, t)
      out.gain.exponentialRampToValueAtTime(0.001, t + 0.5)
      o.connect(out)
      o.start(t)
      o.stop(t + 0.5)
      break
    }
    case 'rain': {
      const n = ctx.createBufferSource()
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.25
      }
      n.buffer = buffer
      const hp = ctx.createBiquadFilter()
      hp.type = 'highpass'
      hp.frequency.value = 800
      out.gain.setValueAtTime(0.2, t)
      out.gain.linearRampToValueAtTime(0, t + 1.2)
      n.connect(hp).connect(out)
      n.start(t)
      break
    }
    case 'click': {
      const o = ctx.createOscillator()
      o.type = 'sine'
      o.frequency.value = 1200
      out.gain.setValueAtTime(0.2, t)
      out.gain.exponentialRampToValueAtTime(0.001, t + 0.05)
      o.connect(out)
      o.start(t)
      o.stop(t + 0.06)
      break
    }
    case 'laser': {
      const o = ctx.createOscillator()
      o.type = 'sawtooth'
      o.frequency.setValueAtTime(1600, t)
      o.frequency.exponentialRampToValueAtTime(120, t + 0.3)
      out.gain.setValueAtTime(0.12, t)
      out.gain.exponentialRampToValueAtTime(0.001, t + 0.3)
      o.connect(out)
      o.start(t)
      o.stop(t + 0.32)
      break
    }
  }
}

export async function renderSynthToWav(kind: SynthKind, seconds = 0.6): Promise<Blob> {
  const sampleRate = 44100
  const length = Math.floor(sampleRate * seconds)
  const offline = new OfflineAudioContext(1, length, sampleRate)

  // Re-implement a simplified offline render by scheduling into offline ctx
  const t = 0
  const out = offline.createGain()
  out.connect(offline.destination)

  // Map kinds into offline (mirror of playSynth, simplified)
  const schedule = () => {
    if (kind === 'coin') {
      const o = offline.createOscillator()
      o.type = 'square'
      o.frequency.setValueAtTime(980, t)
      o.frequency.exponentialRampToValueAtTime(1400, t + 0.08)
      out.gain.setValueAtTime(0.15, t)
      out.gain.exponentialRampToValueAtTime(0.001, t + 0.25)
      o.connect(out)
      o.start(t)
      o.stop(t + 0.26)
    } else if (kind === 'laser') {
      const o = offline.createOscillator()
      o.type = 'sawtooth'
      o.frequency.setValueAtTime(1600, t)
      o.frequency.exponentialRampToValueAtTime(120, t + 0.3)
      out.gain.setValueAtTime(0.12, t)
      out.gain.exponentialRampToValueAtTime(0.001, t + 0.3)
      o.connect(out)
      o.start(t)
      o.stop(t + 0.32)
    } else {
      // noise-based defaults
      const n = offline.createBufferSource()
      const buffer = offline.createBuffer(1, Math.floor(sampleRate * Math.min(seconds, 0.8)), sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleRate * 0.08))
      }
      n.buffer = buffer
      out.gain.value = 0.4
      n.connect(out)
      n.start(t)
    }
  }
  schedule()
  const rendered = await offline.startRendering()
  return audioBufferToWav(rendered)
}

function audioBufferToWav(buffer: AudioBuffer): Blob {
  const numChannels = buffer.numberOfChannels
  const sampleRate = buffer.sampleRate
  const format = 1
  const bitDepth = 16
  const samples = buffer.length
  const blockAlign = (numChannels * bitDepth) / 8
  const byteRate = sampleRate * blockAlign
  const dataSize = samples * blockAlign
  const arrayBuffer = new ArrayBuffer(44 + dataSize)
  const view = new DataView(arrayBuffer)

  writeString(view, 0, 'RIFF')
  view.setUint32(4, 36 + dataSize, true)
  writeString(view, 8, 'WAVE')
  writeString(view, 12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, format, true)
  view.setUint16(22, numChannels, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, byteRate, true)
  view.setUint16(32, blockAlign, true)
  view.setUint16(34, bitDepth, true)
  writeString(view, 36, 'data')
  view.setUint32(40, dataSize, true)

  let offset = 44
  const channels: Float32Array[] = []
  for (let c = 0; c < numChannels; c++) channels.push(buffer.getChannelData(c))
  for (let i = 0; i < samples; i++) {
    for (let c = 0; c < numChannels; c++) {
      const s = Math.max(-1, Math.min(1, channels[c][i]))
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true)
      offset += 2
    }
  }
  return new Blob([arrayBuffer], { type: 'audio/wav' })
}

function writeString(view: DataView, offset: number, str: string) {
  for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i))
}
