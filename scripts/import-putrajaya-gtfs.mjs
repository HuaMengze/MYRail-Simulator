import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const directory = process.argv[2]
if (!directory) throw new Error('Pass the extracted Rapid KL Rail GTFS directory')
const rows = file => readFileSync(join(directory, file + '.txt'), 'utf8').trim().split(/\r?\n/).slice(1)
  .map(row => row.split(','))
const seconds = clock => clock.split(':').reduce((sum, part) => sum * 60 + Number(part), 0)
const tripRows = rows('trips').filter(row => row[0] === 'PYL')
const times = rows('stop_times').filter(row => row[0] === 'PYL')
const frequencies = rows('frequencies').filter(row => row[0].startsWith('PYL_'))
const stopIds = ['PY01','PY03','PY04','PY05','PY06','PY07','PY08','PY09','PY10','PY11','PY12','PY13','PY14','PY15',
  'PY16','PY17','PY18','PY19','PY20','PY21','PY22','PY23','PY24','PY27','PY28','PY29','PY31','PY32','PY33','PY34',
  'PY36','PY37','PY38','PY39','PY40','PY41']
const data = tripRows.map(([, day, trip, , direction]) => {
  const calls = times.filter(row => row[2] === trip).sort((a, b) => Number(a[6]) - Number(b[6]))
  const expected = direction === '0' ? stopIds : stopIds.toReversed()
  if (calls.length !== expected.length || calls.some((row, i) => row[5] !== expected[i])) {
    throw new Error('Unrecognised PYL stop sequence: ' + trip)
  }
  const origin = seconds(calls[0][4])
  const bands = frequencies.filter(row => row[0] === trip)
    .map(([, from, to, headway]) => [seconds(from), seconds(to), Number(headway)])
  if (!bands.length || bands.some(([from, to, headway]) => from >= to || headway <= 0)) throw new Error('Invalid headways: ' + trip)
  return { day, direction: direction === '0' ? 'southbound' : 'northbound',
    calls: calls.map((row, i) => i === 0 ? [0, 0] : [seconds(row[4]) - origin, seconds(row[4]) - seconds(row[3])]), bands }
})
if (data.length !== 6) throw new Error('Expected weekday, Saturday and Sunday in both directions')
writeFileSync(new URL('../src/routes/putrajaya-gtfs.json', import.meta.url), JSON.stringify(data) + '\n')
