const bucketsPerMs = 4
const lastBucket = 4000 * bucketsPerMs
const interchangeWorkKeys = ['interchangeBuildMs', 'interchangePreloadMs', 'interchangeDrawMs', 'interchangeActivated'] as const

interface ResourceSample {
  chunks: number
  geometries: number
  textures: number
  heapMiB: number | null
}

interface StationSample {
  station: string
  positionMetres: number
  simulatedSeconds: number
  stoppingErrorMetres: number
  legPeakKmh: number
  resources: ResourceSample
}

export interface ChunkWork {
  startMetres: number
  terrainMs: number
  trackMs: number
  sceneryMs: number
  mappedMs: number
  structuresMs: number
}

export interface RenderWork {
  chunksBuilt: number
  chunkWork?: ChunkWork[]
  interchangeBuildMs?: number
  interchangeDrawMs?: number
  interchangePreloadMs?: number
  interchangeActivated?: boolean
  trafficBuildMs?: number
  sampleMs?: number
  streamingMs: number
  sceneMs: number
  submitMs: number
  drawCalls: number
  triangles: number
}

interface LongFrame {
  intervalMs: number
  positionMetres: number
  render: RenderWork | null
}

function rounded(ms: number) { return Number(ms.toFixed(2)) }

function roundedChunk(chunk: ChunkWork): ChunkWork {
  return {
    startMetres: chunk.startMetres, terrainMs: rounded(chunk.terrainMs), trackMs: rounded(chunk.trackMs),
    sceneryMs: rounded(chunk.sceneryMs), mappedMs: rounded(chunk.mappedMs), structuresMs: rounded(chunk.structuresMs),
  }
}

export class JourneyBenchmark {
  private readonly buckets = new Uint32Array(lastBucket + 1)
  private previous: number | null = null
  private previousPosition = 0
  private previousRendered = false
  private readonly previousWork: RenderWork = { chunksBuilt: 0, streamingMs: 0, sceneMs: 0, submitMs: 0, drawCalls: 0, triangles: 0 }
  private readonly longFrames: LongFrame[] = []
  private readonly chunkSamples: Array<ChunkWork & { positionMetres: number; intervalMs: number }> = []
  private readonly interchangeSamples: Array<{
    positionMetres: number; intervalMs: number; buildMs: number; preloadMs: number; drawMs: number; activated: boolean
  }> = []
  private peakDrawCalls = 0
  private peakTriangles = 0
  private count = 0
  private drawn = 0
  private duration = 0
  private worst = 0
  private over33 = 0
  private over50 = 0
  private interruptions = 0
  private initialResources: ResourceSample | null = null
  private recentResources: ResourceSample | null = null
  private peakResources: ResourceSample | null = null
  private readonly stationSamples: StationSample[] = []
  private readonly announcementCues: { id: string; simulatedSeconds: number }[] = []
  private legPeakKmh = 0
  private passingTrainMixSamples = 0
  private passingTrainPeakVoices = 0

  constructor(readonly origin: number) {}

  pause() {
    if (this.previous !== null) this.interruptions++
    this.previous = null
  }

  record(now: number, position: number, work?: RenderWork) {
    const previous = this.previous
    if (previous !== null && now > previous) {
      const interval = now - previous
      this.buckets[Math.min(Math.ceil(interval * bucketsPerMs), lastBucket)]++
      this.count++
      if (this.previousRendered) this.drawn++
      if (this.previousRendered && this.previousWork.chunkWork) {
        for (const chunk of this.previousWork.chunkWork) {
          this.chunkSamples.push({ ...roundedChunk(chunk), positionMetres: Math.round(this.previousPosition), intervalMs: rounded(interval) })
        }
      }
      const { interchangeBuildMs = 0, interchangePreloadMs = 0, interchangeDrawMs = 0, interchangeActivated = false } = this.previousWork
      if (this.previousRendered && (interchangeBuildMs || interchangePreloadMs || interchangeActivated)) {
        this.interchangeSamples.push({
          positionMetres: Math.round(this.previousPosition), intervalMs: rounded(interval), buildMs: rounded(interchangeBuildMs),
          preloadMs: rounded(interchangePreloadMs), drawMs: rounded(interchangeDrawMs), activated: interchangeActivated,
        })
      }
      this.duration += interval
      this.worst = Math.max(this.worst, interval)
      if (interval > 33.34) this.recordLongFrame(interval)
      if (interval > 50) this.over50++
    }
    this.previous = now
    this.previousPosition = position
    this.previousRendered = work !== undefined
    if (work) {
      Object.assign(this.previousWork, work)
      this.previousWork.chunkWork = work.chunkWork
      for (const key of interchangeWorkKeys) if (work[key] === undefined) delete this.previousWork[key]
      this.peakDrawCalls = Math.max(this.peakDrawCalls, work.drawCalls)
      this.peakTriangles = Math.max(this.peakTriangles, work.triangles)
    }
  }

  private recordLongFrame(intervalMs: number) {
    this.over33++
    if (this.longFrames.length === 12 && intervalMs <= this.longFrames[11].intervalMs) return
    this.longFrames.push({
      intervalMs,
      positionMetres: Math.round(this.previousPosition),
      render: this.previousRendered ? { ...this.previousWork } : null,
    })
    this.longFrames.sort((a, b) => b.intervalMs - a.intervalMs)
    if (this.longFrames.length > 12) this.longFrames.pop()
  }

  recordSpeed(speedMetresPerSecond: number) {
    this.legPeakKmh = Math.max(this.legPeakKmh, speedMetresPerSecond * 3.6)
  }

  recordPassingTrains(voices: number) {
    if (voices <= 0) return
    this.passingTrainMixSamples++
    this.passingTrainPeakVoices = Math.max(this.passingTrainPeakVoices, voices)
  }

  recordAnnouncement(id: string, simulatedSeconds: number) {
    this.announcementCues.push({ id, simulatedSeconds: rounded(simulatedSeconds) })
  }

  sampleResources(sample: ResourceSample, stop?: Omit<StationSample, 'resources' | 'legPeakKmh'>) {
    this.initialResources ??= sample
    this.recentResources = sample
    if (stop) {
      this.stationSamples.push({ ...stop, legPeakKmh: rounded(this.legPeakKmh), resources: sample })
      this.legPeakKmh = 0
    }
    const peak = this.peakResources ?? sample
    this.peakResources = {
      chunks: Math.max(sample.chunks, peak.chunks),
      geometries: Math.max(sample.geometries, peak.geometries),
      textures: Math.max(sample.textures, peak.textures),
      heapMiB: sample.heapMiB === null ? peak.heapMiB : Math.max(sample.heapMiB, peak.heapMiB ?? 0),
    }
  }

  private percentile(fraction: number) {
    if (!this.count) return null
    let rank = Math.ceil(this.count * fraction)
    for (let i = 1; i < this.buckets.length; i++) {
      rank -= this.buckets[i]
      if (rank <= 0) return i === lastBucket ? '>=3999.75' : i / bucketsPerMs
    }
    return null
  }

  report(position: number) {
    return {
      distanceMetres: Math.round(position - this.origin),
      activeSeconds: Number((this.duration / 1000).toFixed(2)),
      animationFrames: this.count,
      renderedFrames: this.drawn,
      averageAnimationFps: this.count ? Number((this.count * 1000 / this.duration).toFixed(2)) : null,
      p95Ms: this.percentile(.95),
      p99Ms: this.percentile(.99),
      worstMs: this.count ? Number(this.worst.toFixed(2)) : null,
      framesOver33Ms: this.over33,
      framesOver50Ms: this.over50,
      interruptions: this.interruptions,
      peakDrawCalls: this.peakDrawCalls,
      peakTriangles: this.peakTriangles,
      chunkSamples: [...this.chunkSamples],
      passingTrainMix: { samples: this.passingTrainMixSamples, peakVoices: this.passingTrainPeakVoices },
      interchangeSamples: [...this.interchangeSamples],
      longestFrames: this.longFrames.map(({ intervalMs, positionMetres, render }) => ({
        intervalMs: rounded(intervalMs), positionMetres,
        render: render && { ...render, streamingMs: rounded(render.streamingMs), sceneMs: rounded(render.sceneMs), submitMs: rounded(render.submitMs),
          ...(render.interchangeBuildMs !== undefined && { interchangeBuildMs: rounded(render.interchangeBuildMs) }),
          ...(render.interchangeDrawMs !== undefined && { interchangeDrawMs: rounded(render.interchangeDrawMs) }),
          ...(render.interchangePreloadMs !== undefined && { interchangePreloadMs: rounded(render.interchangePreloadMs) }),
          ...(render.trafficBuildMs !== undefined && { trafficBuildMs: rounded(render.trafficBuildMs) }),
          ...(render.sampleMs !== undefined && { sampleMs: rounded(render.sampleMs) }),
          chunkWork: render.chunkWork?.map(roundedChunk) },
      })),
      resources: { first: this.initialResources, last: this.recentResources, sampledPeak: this.peakResources },
      stationSamples: [...this.stationSamples],
      announcementCues: [...this.announcementCues],
    }
  }
}
