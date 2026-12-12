import logo from './myrs.svg?inline'
import { useId } from 'react'

export function RailMark() {
  return <div className="brand" aria-label="MYRail Simulator">
    <img src={logo} width="44" height="44" alt="MYRS" />
    <div><strong>MYRail</strong><small>SIMULATOR</small></div>
  </div>
}

// Original timetable illustration. The livery follows the selected fleet.
export function RailArt({ metro }: { metro: boolean }) {
  const id = useId()
  return <svg className="rail-art" viewBox="0 0 360 184" aria-hidden="true">
    <defs>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor="#173a52" /><stop offset="1" stopColor="#62afa9" />
      </linearGradient>
      <linearGradient id={id + 'body'} x2="0" y2="1">
        <stop stopColor="#fcffff" /><stop offset=".8" stopColor="#bfd5df" /><stop offset="1" stopColor="#86a7ba" />
      </linearGradient>
      <path id={id + 'tower'} d="M-10 0v-39h2v-13h2v-11h2v-8h2v-7l2-13 2 13v7h2v8h2v11h2v13h2V0Z"/>
    </defs>
    <path fill={'url(#' + id + ')'} d="M0 0h360v184H0z"/>
    <circle cx="279" cy="66" r="43" fill="#ffd391" />
    <g fill="#b4d6d9" opacity=".28"><path d="M16 36h83l-42 2H14zm176 18h119l-73 3h-49zm60 9h108v2H250z"/></g>
    <path fill="#315f72" d="M0 79h21V63h13v29h11V76h13V53h10v26h16V67h6v13h28v-9h32v20h12V62l13-22v41h8V53h14v38h14V78h10V65h20v22h8V75h10v10h13V68h6v28h47V80h17V58h18v68H0z"/>
    <g fill="#173c51">
      <use href={'#' + id + 'tower'} x="92" y="107" /><use href={'#' + id + 'tower'} x="120" y="107" />
      <path d="M95 63h21v3H95zm119 51 2-65-5-4-2-8h5v-6h2l2-25 2 25h2v6h5l-2 8-5 4 2 65zm72 4V61l17-24 4-20v29l5 8v64zM0 84h18V69h18v31h15V86h17v16h61V81h14V67h12v36h28V86h23v26h35V92h24v13h48V80h16v13h10V73h21v111H0Z"/>
    </g>
    <g fill="#ffdba2" opacity=".55">
      {[24, 90, 118, 145, 291, 346].map(x => <path key={x} d={`M${x} 77h4v2h-4zm0 6h4v2h-4zm0 6h4v2h-4z`} />)}
    </g>
    {!metro && <g stroke="#0e2a3c" fill="none">
      <path d="M0 94h360M38 109V73h3v36M41 81l28 13H41" />
      <path strokeWidth="2" d="M182 109l-15-8 12-7m-8 0h16" />
    </g>}
    <g transform="translate(0 109)">
      <path d="M0 37h292v7H0z" fill="#061929"/>
      {[22, 106, 148, 254].map(x => <g key={x} fill="#092031"><circle cx={x} cy="43" r="6" /><circle cx={x+14} cy="43" r="6" /></g>)}
      <path fill={'url(#' + id + 'body)'} d={metro ? 'M0 0h295q13 0 16 11l5 20-5 9H0Z' : 'M0 0h271q10 0 20 9l23 20q8 9-9 11H0Z'} />
      <path fill="#0c263a" d={metro ? 'M0 6h304l5 16H0Z' : 'M0 6h287l20 17H0Z'}/>
      <path fill={metro ? '#e03747' : '#dc3379'} d={metro ? 'M0 0h296l10 5H0z' : 'M0 24h307l8 7H0Z'}/>
      {Array.from({ length: 13 }, (_, i) => <path key={i} d={'M' + (i * 21) + ' 6v16'} stroke="#577687" strokeWidth="2" />)}
      {[10,91,148,237].map(x => <g key={x} transform={'translate(' + x + ' 3)'}>
        <rect width="18" height="35" rx="2" fill={metro ? '#f8c238' : '#df4388'} />
        <path fill="#22394d" d="M2 4h6v14H2zm8 0h6v14h-6z" />
        <path stroke="#456173" d="M9 0v35" />
      </g>)}
      <path stroke="#102838" strokeWidth="6" d="M127 0v41"/>
      <path fill="#42657b" d={metro ? 'M279 7h24l4 13h-9Z' : 'M267 7h19l16 14h-12Z'} />
      <path stroke="#a5d3df" strokeWidth="1.3" d={metro ? 'M294 8h8l3 10' : 'M277 8h9l11 10'} />
      <path stroke="#fff4cc" strokeLinecap="round" strokeWidth="3" d="M299 30h11"/>
      <path fill="#87a8ad" d="M0 49h360v4H0z"/><path fill="#0b2231" d="M0 54h360v21H0z"/>
      <path stroke="#385569" d="M0 59h360M0 65h360M0 71h360"/>
    </g>
  </svg>
}
