export function mulberry32(seed: number) {
  let a = seed
  return () => {
    a += 0x6d2b79f5
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function inReservedCell(x: number, z: number) {
  const zones = [
    { x: 0, z: 8, r: 16 },
    { x: -54, z: -6, r: 18 },
    { x: 0, z: -46, r: 16 },
    { x: 62, z: -22, r: 22 },
    { x: 0, z: -78, r: 14 },
    { x: -50, z: -54, r: 16 },
    { x: 44, z: -88, r: 14 },
    { x: 74, z: -112, r: 14 },
    { x: -34, z: -132, r: 22 },
    { x: 0, z: -182, r: 18 }
  ]
  return zones.some(zone => {
    const dx = x - zone.x
    const dz = z - zone.z
    return dx * dx + dz * dz < zone.r * zone.r
  })
}
