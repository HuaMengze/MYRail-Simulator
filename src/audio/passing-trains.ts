export interface PassingTrainSound {
  readonly id: string
  readonly distance: number
  readonly pan: number
  readonly speed: number
}

type Voice = {
  id?: string
  band: BiquadFilterNode
  level: GainNode
  stereo?: StereoPannerNode
}

export class PassingTrains {
  private readonly voices: Voice[]

  constructor(private readonly context: AudioContext, noise: AudioBufferSourceNode, output: GainNode) {
    this.voices = Array.from({ length: 2 }, () => {
      const band = context.createBiquadFilter()
      band.type = 'bandpass'
      band.frequency.value = 490
      band.Q.value = .62
      const level = context.createGain()
      level.gain.value = 0
      const stereo = context.createStereoPanner?.()
      noise.connect(band).connect(level)
      if (stereo) level.connect(stereo).connect(output)
      else level.connect(output)
      return { band, level, stereo }
    })
  }

  mix(trains: readonly PassingTrainSound[], inside: boolean, tunnel: boolean) {
    const loudest = trains.map(train => ({
      train, gain: Math.min(train.speed / 26, 1) * (1 - Math.min(train.distance / 140, 1)) ** 2
        / (1 + (train.distance / 19) ** 2),
    })).filter(entry => entry.gain > .001).sort((a, b) => b.gain - a.gain).slice(0, this.voices.length)
    const now = this.context.currentTime
    for (const voice of this.voices) {
      if (!voice.id || loudest.some(({ train }) => train.id === voice.id)) continue
      voice.id = undefined
      voice.level.gain.setTargetAtTime(0, now, .13)
    }
    for (const { train, gain } of loudest) {
      const voice = this.voices.find(candidate => candidate.id === train.id)
        ?? this.voices.find(candidate => candidate.id === undefined)!
      voice.id = train.id
      const tone = (inside ? 280 : 410) + Math.min(train.speed, 45) * (inside ? 9 : 19)
      voice.band.frequency.setTargetAtTime(tone * (tunnel ? .83 : 1), now, .14)
      voice.stereo?.pan.setTargetAtTime(train.pan * (inside ? .7 : 1), now, .10)
      voice.level.gain.setTargetAtTime(gain * (inside ? .14 : .34) * (tunnel ? 1.13 : 1), now, .12)
    }
    return loudest.length
  }
}
