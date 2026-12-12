// Midpoints between the two local rail polylines in the ERL corridor map.
// Heights are an artistic approximation of the underpass, in metres.
const alignment = [[2896,5333],[3001,5351],[3045,5363],[3073,5374],[3099,5388.5],[3137,5415.5],[3173,5449]]

export function bandarCut(x: number, z: number) {
  if (x <= 2896 || x >= 3173 || z < 5300 || z > 5480) return 0
  for (let i = 1; i < alignment.length; i++) {
    const [bx,bz] = alignment[i], [ax,az] = alignment[i - 1]
    if (x > bx) continue
    const gap = Math.abs(z - az - (x - ax) * (bz - az) / (bx - ax))
    return Math.max(0, Math.min(1, (x - 2896) / 106, (3173 - x) / 83, (22 - gap) / 13))
  }
  return 0
}
