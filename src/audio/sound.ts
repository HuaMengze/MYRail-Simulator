import { fetchLocalAsset } from '../local-assets'

export class TrainAudio {
  private context?: AudioContext
  private output?: GainNode
  private motor?: OscillatorNode
  private motorGain?: GainNode
  private rolling?: BiquadFilterNode
  private rollingGain?: GainNode
  private rainGain?: GainNode
  private enabled = false
  private announcementSource?: AudioBufferSourceNode
  private announcementRequest?: AbortController

  async toggle() {
    if (this.enabled) {
      this.enabled = false
      this.stopAnnouncement()
      this.output?.gain.setTargetAtTime(0, this.context!.currentTime, 0.03)
      return false
    }
    this.context ??= new AudioContext()
    await this.context.resume()
    if (!this.output) this.build(this.context)
    this.enabled = true
    this.output!.gain.setTargetAtTime(0.35, this.context.currentTime, 0.05)
    return true
  }

  private build(context: AudioContext) {
    const output = context.createGain()
    output.gain.value = 0
    output.connect(context.destination)
    const motor = context.createOscillator()
    const motorGain = context.createGain()
    motor.type = 'triangle'
    motorGain.gain.value = 0
    motor.connect(motorGain).connect(output)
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
    noise.connect(rolling).connect(rollingGain).connect(output)
    const rainBand = context.createBiquadFilter()
    rainBand.type = 'bandpass'
    rainBand.frequency.value = 1140
    rainBand.Q.value = .62
    const rainGain = context.createGain()
    rainGain.gain.value = 0
    noise.connect(rainBand).connect(rainGain).connect(output)
    noise.start()
    Object.assign(this, { output, motor, motorGain, rolling, rollingGain, rainGain })
  }

  update(speed: number, throttle: number, brake: number, inPassenger = false) {
    if (!this.enabled || !this.context || !this.motor || !this.motorGain || !this.rolling || !this.rollingGain) return
    const now = this.context.currentTime
    this.motor.frequency.setTargetAtTime(42 + speed * 4.7 + throttle * 9, now, 0.13)
    this.motorGain.gain.setTargetAtTime(throttle * (inPassenger ? 0.008 : 0.016), now, 0.15)
    this.rolling.frequency.setTargetAtTime((135 + speed * 33 + brake * 96) * (inPassenger ? .62 : 1), now, 0.15)
    this.rollingGain.gain.setTargetAtTime(Math.min(0.28, speed * (0.007 + brake * 0.002)) * (inPassenger ? .72 : 1), now, 0.16)
  }

  setRain(amount: number, inCab: boolean) {
    if (!this.context || !this.rainGain) return
    this.rainGain.gain.setTargetAtTime(amount * (inCab ? .16 : .27), this.context.currentTime, .22)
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
    this.stopAnnouncement()
    void this.context?.close()
  }
}
