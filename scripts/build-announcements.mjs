import { spawnSync } from 'node:child_process'
import { mkdir, readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createServer } from 'vite'

const [, , toolsDir, ffmpeg, outputDir, selection] = process.argv
if (!toolsDir || !ffmpeg || !outputDir) throw new Error('Usage: node scripts/build-announcements.mjs <TTS tools directory> <FFmpeg> <output directory> [cue ID | --platform | --shard=1/4]')
const shard = /^--shard=(\d+)\/(\d+)$/.exec(selection ?? '')
const ordinal = shard ? Number(shard[1]) : 1
const shardCount = shard ? Number(shard[2]) : 1
if (ordinal < 1 || ordinal > shardCount) throw new Error('Invalid shard index')
const only = shard ? undefined : selection

const tools = resolve(toolsDir)
const yati = join(tools, 'yati')
const fromTools = createRequire(join(tools, 'package.json'))
const { KokoroTTS } = fromTools('kokoro-js')
const english = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {
  dtype: 'q8', device: 'cpu', session_options: { intraOpNumThreads: 2, interOpNumThreads: 1 },
})
const { Suaradee, G2P_OPTIONS } = await import(pathToFileURL(join(yati, 'js', 'suaradee.js')))
const { G2P } = await import(pathToFileURL(join(yati, 'js', 'g2p', 'ms_g2p.js')))
const loadLexicon = async name => JSON.parse(await readFile(join(yati, 'js', 'g2p', name + '.json'), 'utf8'))
const [vocab, lexE, lexX, lexEn] = await Promise.all(['vocab', 'lexicon_e', 'lexicon_exceptions', 'lexicon_en'].map(loadLexicon))
const malay = await Suaradee.load({
  model: 'yati', local: true, modelRoot: tools + '/', device: 'cpu',
  g2p: new G2P({ vocab, lexE, lexX, lexEn }, G2P_OPTIONS),
  sessionOptions: { intraOpNumThreads: 2, interOpNumThreads: 1 },
})

const speakable = text => text.replace(/\b(?:KLIA|MRT|KTM|LRT|KL|UPM|TRX)\b/g, acronym => [...acronym].join(' '))
const sampleRate = 24_000
const pauseSamples = Math.round(.48 * sampleRate)

function balance(audio) {
  let squares = 0, peak = 0, voiced = 0
  for (const sample of audio) {
    if (!Number.isFinite(sample)) throw new Error('The model returned an invalid audio sample.')
    peak = Math.max(Math.abs(sample), peak)
    if (Math.abs(sample) > .012) { squares += sample * sample; voiced++ }
  }
  if (voiced < sampleRate / 8 || peak < .02) throw new Error('The model returned an empty or silent clip.')
  const gain = Math.min(.74 / peak, .135 / Math.sqrt(squares / voiced), 2)
  return Float32Array.from(audio, sample => sample * gain)
}

const vite = await createServer({ configFile: false, optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, watch: null, hmr: false }, appType: 'custom' })
let cues
try {
  const { serviceRoutes } = await vite.ssrLoadModule('/src/routes/erl.ts')
  const { putrajayaRoutes } = await vite.ssrLoadModule('/src/routes/putrajaya.ts')
  const { announcement } = await vite.ssrLoadModule('/src/audio/announcements.ts')
  const { platformAnnouncements, mrtPlatformAnnouncements, terminatingPlatformAnnouncement } = await vite.ssrLoadModule('/src/audio/station-announcements.ts')
  cues = new Map()
  for (const route of [serviceRoutes.transit.airport, serviceRoutes.express.airport, putrajayaRoutes.southbound]) {
    for (const [call, index] of route.calls.entries()) {
      const station = route.stations[index]
      const kinds = ['next', 'approach', 'arrival']
      if (call === 0 || call === route.calls.length - 1) kinds.push('welcome', 'terminal')
      for (const kind of kinds) {
        const cue = announcement(kind, station.id, route.serviceId, station.name)
        cues.set(cue.id, cue)
      }
    }
  }
  for (const cue of [...Object.values(platformAnnouncements).flatMap(byDirection => Object.values(byDirection)),
    ...Object.values(mrtPlatformAnnouncements), terminatingPlatformAnnouncement]) {
    cues.set(cue.id, cue)
  }
} finally { await vite.close() }
if (only && only !== '--platform' && !cues.has(only)) throw new Error('Unknown cue: ' + only)

await mkdir(resolve(outputDir), { recursive: true })
const selected = only === '--platform' ? [...cues.values()].filter(cue => cue.id.startsWith('platform-'))
  : only ? [cues.get(only)] : [...cues.values()].filter((_, index) => index % shardCount === ordinal - 1)
for (const [index, cue] of selected.entries()) {
  const ms = balance((await malay.speak(cue.ms, { speed: .98, pause: .18 })).audio)
  const en = balance((await english.generate(speakable(cue.en), { voice: 'bf_emma', speed: .96 })).audio)
  const combined = new Float32Array(ms.length + pauseSamples + en.length)
  combined.set(ms)
  combined.set(en, ms.length + pauseSamples)
  const result = spawnSync(resolve(ffmpeg), ['-y', '-v', 'error', '-f', 'f32le', '-ar', String(sampleRate),
    '-ac', '1', '-i', 'pipe:0', '-c:a', 'libmp3lame', '-b:a', '48k', join(resolve(outputDir), cue.id + '.mp3')],
  { input: Buffer.from(combined.buffer), windowsHide: true, encoding: 'utf8' })
  if (result.error) throw result.error
  if (result.status !== 0) throw new Error('FFmpeg failed: ' + result.stderr)
  if (only || (index + 1) % 10 === 0 || index + 1 === selected.length) {
    console.log(`Rendered ${index + 1}/${selected.length}: ${cue.id} (${(combined.length / sampleRate).toFixed(1)} s)`)
  }
}
