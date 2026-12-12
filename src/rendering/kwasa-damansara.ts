import { Color, Group, MeshStandardMaterial, MeshBasicMaterial, Vector3 } from 'three'
import type { BufferGeometry } from 'three'
import type { RailRoute, Station } from '../routes/model'
import { boardingHeight, boardingEdge, opposingTrackHeight, opposingTrackOffset, splitRadius, splitTerminal } from '../routes/platform-layout'
import { batch, segment, type Placement } from './scene-batch'

type Track = (s: number, x: number, y: number) => Vector3

// Both decks continue out of the station. Never fill the space between them
// with a diagonal slab or put a pier through the lower train.
export function splitDeck(route: RailRoute, track: Track, a: number, b: number, parts: Placement[]) {
  const terminal = splitTerminal(route)
  if (!terminal || Math.abs((a+b)/2-terminal.position)>=splitRadius) return false
  const platform = Math.abs((a+b)/2-terminal.position)<terminal.platformLength/2+2
  const width = platform ? 15.5 : 2.93
  for (const side of [-1,1]) {
    const point = (s:number,edge:number) => {
      const x = side<0 ? 0 : opposingTrackOffset(route,s)
      const h = side<0 ? 0 : opposingTrackHeight(route,s)
      return track(s,x+side*edge,h)
    }
    const center = (s:number) => point(s,(width-1.91)/2).add(new Vector3(0,-.79,0))
    parts.push(segment(center(a),center(b),width+1.96,.88,.1))
    if (!platform) {
      const edge = (s:number) => point(s,width).add(new Vector3(0,.11,0))
      parts.push(segment(edge(a),edge(b),.21,.68))
    }
  }
  return true
}

export function splitPiers(route:RailRoute, track:Track, s:number, ground:(x:number)=>number, parts:Placement[]) {
  const terminal = splitTerminal(route)
  if (!terminal || Math.abs(s-terminal.position)>=splitRadius) return false
  const gap = opposingTrackOffset(route,s), lift = opposingTrackHeight(route,s)
  const base = Math.min(0,lift), upper = Math.max(0,lift)
  const lowerX = lift>0 ? 0 : gap
  const upperX = lift>0 ? gap : 0
  const pier = (x:number,head:number) => {
    const foot = Math.min(ground(x)-2,head-1)
    parts.push(segment(track(s-.9,x,(head+foot)/2),track(s+.9,x,(head+foot)/2),1.36,head-foot))
  }
  pier(lowerX,base-.88)
  if (Math.abs(lift)<6.3) pier(upperX,upper-.88)
  else {
    // The portal carries the high span clear of both the lower line and the island.
    const platform = Math.abs(s-terminal.position)<terminal.platformLength/2+2
    const left = platform ? -11.85 : Math.min(lowerX,upperX)-3.96
    const right = platform ? 5.1 : Math.max(lowerX,upperX)+3.96
    for (const x of [left,right]) pier(x,upper-.93)
    parts.push(segment(track(s,left-.7,upper-1.49),track(s,right+.7,upper-1.49),1.86,.8))
  }
  return true
}

export function makeKwasa(group:Group, cube:BufferGeometry, station:Station, track:Track,
  sign:(board:Group,text:string)=>void) {
  const layout = station.platformLayout
  if (layout?.kind !== 'split') return
  const stop = station.position, half = station.platformLength/2
  const decks: Placement[] = [], lights: Placement[] = [], parts: Placement[] = []
  const tile = new Color('#d8dad7'), frame = new Color('#354353'), roof = new Color('#e6e7e2')
  const strip = new Color('#edbd45'), glass = new Color('#83a9b6'), metal = new Color('#9ba7aa')
  for (const side of [-1,1]) {
    const x = side<0 ? 0 : layout.trackSpacing
    const upper = (layout.level === 'upper') === (side<0)
    const y = side<0 ? 0 : upper ? 9 : -9
    const at = (s:number,u:number,h:number) => track(stop+s,x+side*u,y+h)
    for(let a=-half;a<half;a+=3) {
      const b = Math.min(a+3,half)
      const run = (u:number,h:number,w:number,d:number,color:Color,target=parts) =>
        target.push({...segment(at(a,u,h),at(b,u,h),w,d),color})
      run(5.8,(boardingHeight-.4)/2,2*(5.8-boardingEdge),boardingHeight+.4,tile,decks)
      for(const u of [2.08,9.52]) run(u,boardingHeight+.02,.22,.04,strip)
      for(const u of [3.35,8.25]) {
        run(u,5.08,.31,.38,frame)
        run(u,4.88,.2,.04,roof,lights)
      }
      // The paired Kajang rails are static scenery on the far side of each island.
      run(11.6,-.24,3,.32,metal)
      for(const u of [10.88,12.32]) run(u,.01,.085,.19,frame)
      run(13.2,1.01,.19,2.8,metal)
      run(-1.94,.8,.2,2.4,metal)
      run(-1.94,2.07,.24,.17,frame)
      run(-1.94,5.95,.32,.48,metal)
      run(-1.94,6.31,.32,.21,strip)
      if (upper) {
        for(const u of [.95,10.65]) run(u,7.68,7.2,.31,roof)
        run(5.8,7.86,2.53,.14,glass)
      } else run(5.8,7.6,15.8,.2,roof)
    }
    for(let s=-54;s<=54;s+=9) {
      const post = (u:number,lo:number,hi:number,w:number,d:number,color:Color) =>
        parts.push({ ...segment(at(s-d/2,u,(lo+hi)/2),at(s+d/2,u,(lo+hi)/2),w,hi-lo),color })
      post(-1.94,1.98,7.7,.26,.28,frame)
      for(const u of [3.35,8.25]) post(u,boardingHeight,7.68,.44,.44,frame)
      post(5.8,7.31,7.55,16.1,.28,metal)
      if(Math.abs(s)===54) {
        post(5.8,5.74,7.43,16.15,.38,metal)
        const board = new Group()
        board.position.copy(at(s-.22,0,6.28))
        const ahead = at(s-1,0,0).sub(at(s,0,0))
        board.rotation.y = Math.atan2(ahead.x,ahead.z)
        sign(board,'PY01   Kwasa Damansara    '+(upper?'04':'03'))
        group.add(board)
      }
      if(s%27===0) {
        const board = new Group()
        board.position.copy(at(s,3.09,4.47))
        const right = at(s,-side,0).sub(at(s,0,0))
        board.rotation.y = Math.atan2(-side*right.x,-side*right.z)
        sign(board,'PY01  Kwasa Damansara   •   '+(upper?'04':'03'))
        group.add(board)
      }
    }
  }
  batch(group,cube,new MeshStandardMaterial(),decks).name='Station platform deck'
  batch(group,cube,new MeshStandardMaterial(),parts).name='Kwasa two-level station'
  batch(group,cube,new MeshBasicMaterial(),lights).name='Kwasa platform lights'
}
