import { spawnSync } from 'node:child_process'
import { mkdir, mkdtemp, rm, rmdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const [, , speechCommand, encoderCommand] = process.argv
if (!speechCommand || !encoderCommand) throw new Error('Pass the paths to eSpeak NG and FFmpeg.')
const speech = resolve(speechCommand), encoder = resolve(encoderCommand)
const root = fileURLToPath(new URL('../', import.meta.url))
const scratch = await mkdtemp(join(tmpdir(), 'myrail-mrt-pa-'))
const malay = join(scratch, 'ms.wav'), english = join(scratch, 'en.wav')
const voiceData = process.platform === 'win32' ? ['--path=' + dirname(speech)] : []
const say = (file, voice, text) => run(speech,
  [...voiceData, '-b', '1', '-v', voice, '-s', '164', '-w', file,
    text.replace(/\bMRT\b/g, 'M R T').replace(/\bKLIA\b/g, 'K L I A')],
  dirname(speech))

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, windowsHide: true, encoding: 'utf8' })
  if (result.error) throw result.error
  if (result.status !== 0) throw new Error(command + ' exited with status ' + result.status + ': ' + result.stderr)
}

const vite = await createServer({ root, configFile: false, optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, watch: null }, appType: 'custom' })
try {
  const { putrajayaRoutes } = await vite.ssrLoadModule('/src/routes/putrajaya.ts')
  const { announcement, announcementAudioPath } = await vite.ssrLoadModule('/src/audio/announcements.ts')
  const route = putrajayaRoutes.southbound
  await mkdir(join(root, 'public', 'pa'), { recursive: true })
  let count = 0
  for (const [index, station] of route.stations.entries()) {
    const kinds = ['next', 'approach', 'arrival']
    if (index === 0 || index === route.stations.length - 1) kinds.push('welcome', 'terminal')
    for (const kind of kinds) {
      const cue = announcement(kind, station.id, route.serviceId, station.name)
      say(malay, 'ms', cue.ms)
      say(english, 'en-gb', cue.en)
      run(encoder, ['-y', '-v', 'error', '-i', malay, '-i', english,
        '-filter_complex', '[0:a]apad=pad_len=8820[ms];[ms][1:a]concat=n=2:v=0:a=1',
        '-ac', '1', '-ar', '22050', '-c:a', 'libmp3lame', '-b:a', '32k',
        join(root, 'public', announcementAudioPath(cue.id))])
      count++
    }
  }
  console.log(`Generated ${count} bilingual MRT recordings.`)
} finally {
  await vite.close()
  await Promise.all([malay, english].map(file => rm(file, { force: true })))
  await rmdir(scratch)
}
