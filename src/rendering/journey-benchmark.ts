const bucketsPerMs = 4
const lastBucket = 4000 * bucketsPerMs

interface ResourceSample {
  chunks: number
  geometries: number
  textures: number
  heapMiB: number | null
}

export class JourneyBenchmark {
  private readonly buckets = new Uint32Array(lastBucket + 1)
  private previous: number | null = null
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

  constructor(readonly origin: number) {}

  pause() {
    if (this.previous !== null) this.interruptions++
    this.previous = null
  }

  record(now: number, rendered: boolean) {
    const previous = this.previous
    this.previous = now
    if (previous === null || now <= previous) return
    const interval = now - previous
    this.buckets[Math.min(Math.ceil(interval * bucketsPerMs), lastBucket)]++
    this.count++
    if (rendered) this.drawn++
    this.duration += interval
    this.worst = Math.max(this.worst, interval)
    if (interval > 33.34) this.over33++
    if (interval > 50) this.over50++
  }

  sampleResources(sample: ResourceSample) {
    this.initialResources ??= sample
    this.recentResources = sample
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
      resources: { first: this.initialResources, last: this.recentResources, sampledPeak: this.peakResources },
    }
  }
}
