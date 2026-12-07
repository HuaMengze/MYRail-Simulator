import { fetchLocalAsset } from '../local-assets'
import { brakeNotches, powerNotches } from '../physics/controls'
import { announcementAudioPath } from './announcements'
import type { AnnouncementKind } from './announcements'
import type { WeatherShelter } from '../environment/weather'
import { PassingTrains } from './passing-trains'
import type { PassingTrainSound } from './passing-trains'

export type ListeningPosition = 'cab' | 'passenger' | 'outside'
export type PlatformSpeaker = { distance: number; pan: number }

type Playback = {
  id: string
  kind: AnnouncementKind
  accelerated?: boolean
  replay?: boolean
  relevant?: () => boolean
  caption: (duration?: number) => void
}

function isStop(kind?: AnnouncementKind) { return kind === 'arrival' || kind === 'terminal' }

const acoustics = {
  cab: { level: .82, cutoff: 2900, paLevel: .82, paCutoff: 3100, reflection: .09 },
  passenger: { level: .58, cutoff: 1550, paLevel: 1, paCutoff: 5600, reflection: .065 },
  outside: { level: 1, cutoff: 9600, paLevel: .05, paCutoff: 1250, reflection: .28 },
} as const

export class TrainAudio {
  private context?: AudioContext
  private output?: GainNode
  private motor?: OscillatorNode
  private motorGain?: GainNode
  private motorHarmonic?: OscillatorNode
  private motorHarmonicGain?: GainNode
  private rolling?: BiquadFilterNode
  private rollingGain?: GainNode
  private rumbleGain?: GainNode
  private rainGain?: GainNode
  private rainBand?: BiquadFilterNode
  private thunderGain?: GainNode
  private thunderBand?: BiquadFilterNode
  private brakeBand?: BiquadFilterNode
  private brakeGain?: GainNode
  private vehicleMix?: BiquadFilterNode
  private reflectionGain?: GainNode
  private paMix?: BiquadFilterNode
  private paLevel?: GainNode
  private noiseBuffer?: AudioBuffer
  private passingTrains?: PassingTrains
  private hornUntil = 0
  private enabled = false
  private wantsSound = false
  private latestMix: [number, number, number, ListeningPosition, boolean] = [0, 0, 0, 'cab', false]
  private announcementSource?: AudioBufferSourceNode
  private announcementRequest?: AbortController
  private activeAnnouncement?: Playback
  private pendingAnnouncement?: Playback
  private platformSpeaker?: PlatformSpeaker
  private platformAudio?: {
    request: AbortController
    voice?: AudioBufferSourceNode
    level?: GainNode
    pan?: StereoPannerNode
  }

  toggle() { return this.setEnabled(!this.wantsSound) }

  async setEnabled(enabled: boolean) {
    this.wantsSound = enabled
    if (!enabled) {
      this.enabled = false
      this.passingTrains?.mix([], false, false)
      this.stopAnnouncement()
      this.stopPlatformAnnouncement()
      this.output?.gain.setTargetAtTime(0, this.context!.currentTime, 0.03)
      return false
    }
    if (this.enabled && this.context?.state === 'running') return true
    this.context ??= new AudioContext()
    await this.context.resume()
    if (!this.wantsSound) return false
    if (!this.output) this.build(this.context)
    this.enabled = true
    this.update(...this.latestMix)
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
    const reflection = context.createDelay(.2)
    reflection.delayTime.value = .072
    const reflectionTone = context.createBiquadFilter()
    reflectionTone.type = 'lowpass'
    reflectionTone.frequency.value = 1150
    const reflectionGain = context.createGain()
    reflectionGain.gain.value = 0
    vehicleMix.connect(reflection).connect(reflectionTone).connect(reflectionGain).connect(output)
    const paMix = context.createBiquadFilter()
    paMix.type = 'lowpass'
    paMix.frequency.value = acoustics.cab.paCutoff
    const paLevel = context.createGain()
    paLevel.gain.value = acoustics.cab.paLevel
    paMix.connect(paLevel).connect(output)
    const motor = context.createOscillator()
    const motorGain = context.createGain()
    motor.type = 'triangle'
    motorGain.gain.value = 0
    motor.connect(motorGain).connect(vehicleMix)
    motor.start()
    const motorHarmonic = context.createOscillator()
    const motorHarmonicGain = context.createGain()
    motorHarmonic.type = 'triangle'
    motorHarmonicGain.gain.value = 0
    motorHarmonic.connect(motorHarmonicGain).connect(vehicleMix)
    motorHarmonic.start()
    const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate)
    const channel = buffer.getChannelData(0)
    for (let index = 0; index < channel.length; index++) channel[index] = Math.random() * 2 - 1
    const noise = context.createBufferSource()
    noise.buffer = buffer
    noise.loop = true
    const rolling = context.createBiquadFilter()
    rolling.type = 'bandpass'
    rolling.Q.value = .65
    const rollingGain = context.createGain()
    rollingGain.gain.value = 0
    noise.connect(rolling).connect(rollingGain).connect(vehicleMix)
    const rumble = context.createBiquadFilter()
    rumble.type = 'lowpass'
    rumble.frequency.value = 155
    const rumbleGain = context.createGain()
    rumbleGain.gain.value = 0
    noise.connect(rumble).connect(rumbleGain).connect(vehicleMix)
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
    const thunderBand = context.createBiquadFilter()
    thunderBand.type = 'lowpass'
    thunderBand.frequency.value = 145
    thunderBand.Q.value = .2
    const thunderGain = context.createGain()
    thunderGain.gain.value = 0
    noise.connect(thunderBand).connect(thunderGain).connect(output)
    this.passingTrains = new PassingTrains(context, noise, output)
    noise.start()
    Object.assign(this, { output, vehicleMix, reflectionGain, paMix, paLevel, motor, motorGain, motorHarmonic,
      motorHarmonicGain, rolling, rollingGain, rumbleGain, rainBand, rainGain, thunderBand, thunderGain, brakeBand, brakeGain, noiseBuffer: buffer })
  }

  update(speed: number, throttle: number, brake: number, listening: ListeningPosition = 'cab', covered = false) {
    this.latestMix = [speed, throttle, brake, listening, covered]
    if (!this.enabled || !this.context) return
    const now = this.context.currentTime
    const { level, cutoff, paLevel, paCutoff, reflection } = acoustics[listening]
    const power = throttle / powerNotches
    const braking = brake / brakeNotches
    const motion = Math.min(speed / 4, 1)
    const pitch = 48 + speed * 4 + power * 11
    this.vehicleMix?.frequency.setTargetAtTime(cutoff, now, .14)
    this.reflectionGain?.gain.setTargetAtTime(covered ? reflection : 0, now, .18)
    this.paMix?.frequency.setTargetAtTime(paCutoff, now, .13)
    this.paLevel?.gain.setTargetAtTime(paLevel, now, .13)
    this.brakeBand?.frequency.setTargetAtTime(1160 + Math.min(speed, 25) * 39, now, .13)
    this.brakeGain?.gain.setTargetAtTime(motion * braking * level * .085, now, .12)
    this.motor?.frequency.setTargetAtTime(pitch, now, .13)
    this.motorGain?.gain.setTargetAtTime(power * level * .068, now, .15)
    this.motorHarmonic?.frequency.setTargetAtTime(pitch * 2.03, now, .13)
    this.motorHarmonicGain?.gain.setTargetAtTime(power * level * (.034 - motion * .014), now, .15)
    this.rolling?.frequency.setTargetAtTime(220 + speed * 29, now, .15)
    this.rollingGain?.gain.setTargetAtTime(Math.min(.26, speed * .009) * level, now, .16)
    this.rumbleGain?.gain.setTargetAtTime(Math.min(.145, speed * .011) * (listening === 'outside' ? .76 : 1), now, .18)
  }

  setRain(amount: number, insideTrain: boolean, shelter: WeatherShelter) {
    if (!this.context || !this.rainGain || !this.rainBand) return
    const now = this.context.currentTime
    const roof = shelter === 'roof'
    this.rainBand.frequency.setTargetAtTime(roof ? 480 : 1140, now, .22)
    const level = shelter === 'tunnel' ? 0 : roof ? (insideTrain ? .045 : .105) : (insideTrain ? .16 : .27)
    this.rainGain.gain.setTargetAtTime(amount * level, now, .22)
  }

  setThunder(amount: number, insideTrain: boolean, sheltered: boolean) {
    if (!this.context || !this.thunderBand || !this.thunderGain) return
    const now = this.context.currentTime
    this.thunderBand.frequency.setTargetAtTime(sheltered ? 66 : insideTrain ? 115 : 190, now, .12)
    this.thunderGain.gain.setTargetAtTime(amount * (sheltered ? .13 : insideTrain ? .48 : .76), now, .09)
  }

  mixPassingTrains(trains: readonly PassingTrainSound[], inside: boolean, tunnel: boolean) {
    return this.enabled ? this.passingTrains?.mix(trains, inside, tunnel) ?? 0 : 0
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
    motor.connect(band).connect(gain).connect(this.vehicleMix!)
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
    tone.connect(filter).connect(gain).connect(this.vehicleMix!)
    tone.start(at)
    tone.stop(at + duration)
    tone.onended = () => { tone.disconnect(); filter.disconnect(); gain.disconnect() }
  }

  bell() { if (this.paMix) this.tones([659, 880, 1047], this.paMix) }

  protectionAlarm(intervention: boolean) { this.tones(intervention ? [440, 440, 440] : [740, 590]) }

  private tones(frequencies: readonly number[], destination = this.output) {
    if (!this.enabled || !this.context || !destination) return
    const context = this.context
    for (const [index, frequency] of frequencies.entries()) {
      const at = context.currentTime + index * 0.13
      const tone = context.createOscillator()
      const gain = context.createGain()
      tone.frequency.value = frequency
      gain.gain.setValueAtTime(0.12, at)
      gain.gain.exponentialRampToValueAtTime(0.001, at + 0.35)
      tone.connect(gain).connect(destination)
      tone.start(at)
      tone.stop(at + 0.36)
      tone.onended = () => { tone.disconnect(); gain.disconnect() }
    }
  }

  announce(playback: Playback) {
    if (!this.enabled) {
      playback.caption()
      return
    }
    if (playback.replay || (playback.accelerated && isStop(playback.kind) && this.activeAnnouncement
      && !this.activeAnnouncement.replay && !isStop(this.activeAnnouncement.kind))) this.stopAnnouncement()
    if (this.activeAnnouncement) {
      if (!this.pendingAnnouncement || !isStop(this.pendingAnnouncement.kind) || isStop(playback.kind)) {
        this.pendingAnnouncement = playback
      }
      return
    }
    void this.playAnnouncement(playback)
  }

  setPlatformSpeaker(speaker?: PlatformSpeaker) {
    this.platformSpeaker = speaker
    const { level, pan } = this.platformAudio ?? {}
    if (!level || !pan || !this.context) return
    const { currentTime } = this.context
    const gain = speaker && speaker.distance < 175 ? 1.25 / (1 + (speaker.distance / 42) ** 2) : 0
    level.gain.setTargetAtTime(gain, currentTime, .12)
    pan.pan.setTargetAtTime(speaker?.pan ?? 0, currentTime, .12)
  }

  async announcePlatform(id: string, caption: (duration?: number) => void) {
    if (!this.enabled || !this.context || !this.output) { caption(); return }
    this.stopPlatformAnnouncement()
    const request = new AbortController()
    const playback: NonNullable<TrainAudio['platformAudio']> = { request }
    this.platformAudio = playback
    const { context, output } = this
    try {
      const response = await fetchLocalAsset(announcementAudioPath(id), { signal: request.signal })
      if (!response.ok) throw new Error('Platform announcement unavailable')
      const clip = await context.decodeAudioData(await response.arrayBuffer())
      if (request.signal.aborted) return
      const voice = context.createBufferSource()
      const filter = context.createBiquadFilter()
      const level = context.createGain()
      const pan = context.createStereoPanner()
      voice.buffer = clip
      filter.type = 'bandpass'
      filter.frequency.value = 1450
      filter.Q.value = .55
      level.gain.value = 0
      voice.connect(filter).connect(pan).connect(level).connect(output)
      Object.assign(playback, { voice, level, pan })
      this.setPlatformSpeaker(this.platformSpeaker)
      voice.onended = () => {
        voice.disconnect()
        filter.disconnect()
        pan.disconnect()
        level.disconnect()
        if (this.platformAudio === playback) this.platformAudio = undefined
      }
      voice.start()
      caption(clip.duration * 1000)
    } catch (error) {
      if (request.signal.aborted) return
      this.platformAudio = undefined
      console.warn('Unable to play platform announcement', error)
      caption()
    }
  }

  stopPlatformAnnouncement() {
    const playback = this.platformAudio
    this.platformAudio = undefined
    playback?.request.abort()
    playback?.voice?.stop()
  }

  private async playAnnouncement(playback: Playback) {
    if (!this.enabled || playback.relevant?.() === false) return
    const request = new AbortController()
    this.activeAnnouncement = playback
    this.announcementRequest = request
    const context = this.context!
    const mix = this.paMix!
    try {
      const response = await fetchLocalAsset(announcementAudioPath(playback.id), { signal: request.signal })
      if (!response.ok) throw new Error('Announcement unavailable')
      const clip = await context.decodeAudioData(await response.arrayBuffer())
      if (request.signal.aborted || !this.enabled) return
      if (playback.relevant?.() === false) {
        this.finishAnnouncement(request)
        return
      }
      const voice = context.createBufferSource()
      voice.buffer = clip
      const filter = context.createBiquadFilter()
      filter.type = 'highpass'
      filter.frequency.value = 160
      const paGain = context.createGain()
      paGain.gain.value = 1.65
      voice.connect(filter).connect(paGain).connect(mix)
      this.announcementSource = voice
      voice.onended = () => {
        voice.disconnect()
        filter.disconnect()
        paGain.disconnect()
        this.finishAnnouncement(request)
      }
      this.bell()
      voice.start(context.currentTime + 0.52)
      playback.caption((clip.duration + .52) * 1000)
    } catch (error) {
      if (request.signal.aborted) return
      console.warn('Unable to play station announcement', error)
      if (playback.relevant?.() !== false) playback.caption()
      this.finishAnnouncement(request)
    }
  }

  private finishAnnouncement(request: AbortController) {
    if (this.announcementRequest !== request) return
    const next = this.pendingAnnouncement
    this.pendingAnnouncement = undefined
    this.activeAnnouncement = undefined
    this.announcementRequest = undefined
    this.announcementSource = undefined
    if (next) void this.playAnnouncement(next)
  }

  stopAnnouncement() {
    const source = this.announcementSource
    this.pendingAnnouncement = undefined
    this.activeAnnouncement = undefined
    this.announcementRequest?.abort()
    this.announcementRequest = undefined
    this.announcementSource = undefined
    source?.stop()
  }

  dispose() {
    this.wantsSound = false
    this.stopAnnouncement()
    this.stopPlatformAnnouncement()
    void this.context?.close()
  }
}
