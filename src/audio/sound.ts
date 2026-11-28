import { fetchLocalAsset } from '../local-assets'

export type ListeningPosition = 'cab' | 'passenger' | 'outside'

const acoustics = {
  cab: { level: .82, cutoff: 2900 },
  passenger: { level: .58, cutoff: 1550 },
  outside: { level: 1, cutoff: 9600 },
} as const

export class TrainAudio {
  private context?: AudioContext
  private output?: GainNode
  private motor?: OscillatorNode
  private motorGain?: GainNode
  private rolling?: BiquadFilterNode
  private rollingGain?: GainNode
  private rainGain?: GainNode
  private brakeGain?: GainNode
  private vehicleMix?: BiquadFilterNode
  private noiseBuffer?: AudioBuffer
  private hornUntil = 0
  private enabled = false
  private wantsSound = false
  private announcementSource?: AudioBufferSourceNode
  private announcementRequest?: AbortController

  toggle() { return this.setEnabled(!this.wantsSound) }

  async setEnabled(enabled: boolean) {
    this.wantsSound = enabled
    if (!enabled) {
      this.enabled = false
      this.stopAnnouncement()
      this.output?.gain.setTargetAtTime(0, this.context!.currentTime, 0.03)
      return false
    }
    if (this.enabled && this.context?.state === 'running') return true
    this.context ??= new AudioContext()
    await this.context.resume()
    if (!this.wantsSound) return false
    if (!this.output) this.build(this.context)
    this.enabled = true
    this.output!.gain.setTargetAtTime(0.35, this.context.currentTime, 0.05)
    return true
  }

  private build(context: AudioContext) {
    const output = context.createGain()
    output.gain.value = 0
    output.connect(context.destination)
    const vehicleMix = context.createBiquadFilter()
    vehicleMix.type = 'lowpass'
    vehicleMix.frequency.value = acoustics.cab.cutoff
    vehicleMix.connect(output)
    const motor = context.createOscillator()
    const motorGain = context.createGain()
    motor.type = 'triangle'
    motorGain.gain.value = 0
    motor.connect(motorGain).connect(vehicleMix)
    motor.start()
    const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate)
    const channel = buffer.getChannelData(0)
    for (let index = 0; index < channel.length; index++) channel[index] = Math.random() * 2 - 1
    const noise = context.createBufferSource()
    noise.buffer = buffer
    noise.loop = true
    const rolling = context.createBiquadFilter()
    rolling.type = 'lowpass'
    const rollingGain = context.createGain()
    rollingGain.gain.value = 0
    noise.connect(rolling).connect(rollingGain).connect(vehicleMix)
    const brakeBand = context.createBiquadFilter()
    brakeBand.type = 'bandpass'
    brakeBand.frequency.value = 1850
    brakeBand.Q.value = 2.2
    const brakeGain = context.createGain()
    brakeGain.gain.value = 0
    noise.connect(brakeBand).connect(brakeGain).connect(vehicleMix)
    const rainBand = context.createBiquadFilter()
    rainBand.type = 'bandpass'
    rainBand.frequency.value = 1140
    rainBand.Q.value = .62
    const rainGain = context.createGain()
    rainGain.gain.value = 0
    noise.connect(rainBand).connect(rainGain).connect(output)
    noise.start()
    Object.assign(this, { output, vehicleMix, motor, motorGain, rolling, rollingGain, rainGain, brakeGain, noiseBuffer: buffer })
  }

  update(speed: number, throttle: number, brake: number, listening: ListeningPosition = 'cab') {
    if (!this.enabled || !this.context || !this.motor || !this.motorGain || !this.rolling || !this.rollingGain) return
    const now = this.context.currentTime
    const { level, cutoff } = acoustics[listening]
    this.vehicleMix?.frequency.setTargetAtTime(cutoff, now, .14)
    this.brakeGain?.gain.setTargetAtTime(Math.min(speed / 6, 1) * Math.min(brake / 5, 1) * level * .085, now, .12)
    this.motor.frequency.setTargetAtTime(42 + speed * 4.7 + throttle * 9, now, 0.13)
    this.motorGain.gain.setTargetAtTime(throttle * level * .017, now, 0.15)
    this.rolling.frequency.setTargetAtTime(135 + speed * 33, now, 0.15)
    this.rollingGain.gain.setTargetAtTime(Math.min(.28, speed * .008) * level, now, 0.16)
  }

  setRain(amount: number, inCab: boolean) {
    if (!this.context || !this.rainGain) return
    this.rainGain.gain.setTargetAtTime(amount * (inCab ? .16 : .27), this.context.currentTime, .22)
  }

  horn(listening: ListeningPosition) {
    if (!this.enabled || !this.context || !this.output) return
    const { currentTime: now } = this.context
    if (now < this.hornUntil) return
    this.hornUntil = now + .55
    const level = acoustics[listening].level
    this.pulse(330, 319, now, .49, .15 * level, 'sawtooth', 740)
    this.pulse(415, 403, now + .018, .47, .12 * level, 'triangle', 930)
  }

  doors(open: boolean, listening: ListeningPosition) {
    if (!this.enabled || !this.context || !this.output || !this.noiseBuffer) return
    const context = this.context
    const now = context.currentTime
    const level = acoustics[listening].level
    const duration = open ? .65 : .58
    const motor = context.createBufferSource()
    motor.buffer = this.noiseBuffer
    const band = context.createBiquadFilter()
    band.type = 'bandpass'
    band.frequency.value = 510
    band.Q.value = .83
    const gain = context.createGain()
    gain.gain.setValueAtTime(.001, now)
    gain.gain.linearRampToValueAtTime(.16 * level, now + .11)
    gain.gain.setValueAtTime(.12 * level, now + duration - .13)
    gain.gain.exponentialRampToValueAtTime(.001, now + duration)
    motor.connect(band).connect(gain).connect(this.output)
    motor.start(now, 0, duration)
    motor.onended = () => { motor.disconnect(); band.disconnect(); gain.disconnect() }
    this.pulse(116, 62, now + duration - .05, .09, (open ? .065 : .12) * level, 'triangle', 560)
    this.pulse(710, 490, now + duration - .035, .06, .04 * level, 'triangle', 1100)
  }

  private pulse(start: number, end: number, at: number, duration: number, level: number, shape: OscillatorType, damping: number) {
    const context = this.context!
    const tone = context.createOscillator()
    tone.type = shape
    tone.frequency.setValueAtTime(start, at)
    tone.frequency.exponentialRampToValueAtTime(end, at + duration)
    const filter = context.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = damping
    const gain = context.createGain()
    gain.gain.setValueAtTime(.001, at)
    gain.gain.linearRampToValueAtTime(level, at + Math.min(.043, duration / 3))
    gain.gain.exponentialRampToValueAtTime(.001, at + duration)
    tone.connect(filter).connect(gain).connect(this.output!)
    tone.start(at)
    tone.stop(at + duration)
    tone.onended = () => { tone.disconnect(); filter.disconnect(); gain.disconnect() }
  }

  bell() { this.tones([659, 880, 1047]) }

  protectionAlarm(intervention: boolean) { this.tones(intervention ? [440, 440, 440] : [740, 590]) }

  private tones(frequencies: readonly number[]) {
    if (!this.enabled || !this.context || !this.output) return
    const context = this.context
    for (const [index, frequency] of frequencies.entries()) {
      const at = context.currentTime + index * 0.13
      const tone = context.createOscillator()
      const gain = context.createGain()
      tone.frequency.value = frequency
      gain.gain.setValueAtTime(0.12, at)
      gain.gain.exponentialRampToValueAtTime(0.001, at + 0.35)
      tone.connect(gain).connect(this.output)
      tone.start(at)
      tone.stop(at + 0.36)
    }
  }

  async announce(id: string) {
    if (!this.enabled || !this.context || !this.output) return
    this.stopAnnouncement()
    const request = new AbortController()
    this.announcementRequest = request
    const context = this.context
    try {
      const response = await fetchLocalAsset('pa/' + id + '.wav', { signal: request.signal })
      if (!response.ok) throw new Error('Announcement unavailable')
      const clip = await context.decodeAudioData(await response.arrayBuffer())
      if (request.signal.aborted || !this.enabled) return
      const voice = context.createBufferSource()
      voice.buffer = clip
      const filter = context.createBiquadFilter()
      filter.type = 'highpass'
      filter.frequency.value = 160
      const paGain = context.createGain()
      paGain.gain.value = 1.65
      voice.connect(filter).connect(paGain).connect(this.output)
      this.announcementSource = voice
      voice.onended = () => {
        voice.disconnect()
        filter.disconnect()
        paGain.disconnect()
        if (this.announcementSource === voice) this.announcementSource = undefined
      }
      this.bell()
      voice.start(context.currentTime + 0.52)
    } catch (error) {
      if (!request.signal.aborted) console.warn('Unable to play station announcement', error)
    }
  }

  stopAnnouncement() {
    this.announcementRequest?.abort()
    this.announcementRequest = undefined
    this.announcementSource?.stop()
    this.announcementSource = undefined
  }

  dispose() {
    this.wantsSound = false
    this.stopAnnouncement()
    void this.context?.close()
  }
}
