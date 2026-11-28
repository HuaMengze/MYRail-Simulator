const warmupMs = 3000
const sampleMs = 20000

export class FrameBenchmark {
  private first: number | null = null
  private previous: number | null = null
  private firstPosition = 0
  private timestamp = 0
  private configuration = ''
  private intervals: number[] = []

  reset() {
    this.first = null
    this.previous = null
    this.intervals.length = 0
  }

  record(now: number, position: number, configuration: string) {
    if (configuration !== this.configuration) {
      this.reset()
      this.configuration = configuration
    }
    this.first ??= now
    if (now - this.first < warmupMs) return
    const previous = this.previous
    this.previous = now
    if (previous === null) {
      this.firstPosition = position
      this.timestamp = now
      return
    }
    this.intervals.push(now - previous)
    const duration = now - this.timestamp
    if (duration < sampleMs) return

    const times = this.intervals.sort((a, b) => a - b)
    const percentile = (p: number) => Number(times[Math.ceil(p * times.length) - 1].toFixed(2))
    return {
      durationSeconds: Number((duration / 1000).toFixed(2)),
      frameCount: times.length,
      averageFps: Number((times.length * 1000 / duration).toFixed(2)),
      medianMs: percentile(.5),
      p95Ms: percentile(.95),
      p99Ms: percentile(.99),
      worstMs: percentile(1),
      framesOver33Ms: times.filter(time => time > 33.34).length,
      framesOver50Ms: times.filter(time => time > 50).length,
      distanceMetres: Math.round(position - this.firstPosition),
    }
  }
}
