// MRT Corp's Putrajaya Line station directory lists these platform layouts.
// https://www.mymrt.com.my/projects/putrajaya-line/stations/
export const elevatedIslandStations = new Set([
  'Sungai Buloh',
  'Damansara Damai',
  'Sri Damansara Barat',
  'Sri Damansara Timur',
  'Metro Prima',
  'Kepong Baru',
  'Jinjang',
  'Sri Delima',
  'Kampung Batu',
  'Kuchai',
  'Taman Naga Emas',
  'Serdang Raya Utara',
  'Serdang Raya Selatan',
  'Serdang Jaya',
  'UPM',
  'Taman Equine',
  'Putra Permai',
  '16 Sierra',
  'Cyberjaya Utara',
  'Cyberjaya City Centre',
  'Putrajaya Sentral',
])

export const elevatedSideStations = new Set([
  'Kampung Selamat',
  'Sri Damansara Sentral',
  'Kentonmen',
  'Sungai Besi',
])

// The underground reference design distinguishes these from the stacked stops.
// https://ph01.tci-thaijo.org/index.php/SEAGS_AGSSEA_Journal/article/download/259086/173219/984425
export const undergroundIslandStations = new Set([
  'Sentul Barat',
  'Titiwangsa',
  'Hospital Kuala Lumpur',
  'Raja Uda',
  'Conlay',
  'Chan Sow Lin',
])

// MRT Corp lists Jalan Ipoh as an island platform at the half-sunken station.
export const trenchIslandStations = new Set(['Jalan Ipoh'])

// The reference design and the passenger platform signs identify the two levels.
export const undergroundStackedStations = new Set(['Ampang Park', 'Persiaran KLCC', 'Tun Razak Exchange'])
