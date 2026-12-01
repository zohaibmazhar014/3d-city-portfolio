export const DISTRICTS = {
  plaza: { x: 0, z: 8 },
  about: { x: -54, z: -6 },
  skills: { x: 0, z: -46 },
  projects: { x: 62, z: -22 },
  metro: { x: 0, z: -78 },
  services: { x: -50, z: -54 },
  lab: { x: 44, z: -88 },
  experiments: { x: 74, z: -112 },
  garden: { x: -34, z: -132 },
  contact: { x: 0, z: -182 }
} as const

export interface Waypoint {
  id: string
  position: [number, number, number]
  target: [number, number, number]
  fov: number
}

export const CAMERA_PATH: Waypoint[] = [
  { id: 'home', position: [18, 78, 108], target: [0, 10, -24], fov: 46 },
  { id: 'about', position: [-32, 16, 28], target: [-54, 7, -8], fov: 40 },
  { id: 'skills', position: [16, 14, 8], target: [0, 26, -46], fov: 38 },
  { id: 'work', position: [36, 20, 18], target: [62, 8, -24], fov: 42 },
  { id: 'experience', position: [18, 7, -52], target: [0, 2, -86], fov: 48 },
  { id: 'services', position: [-28, 11, -28], target: [-50, 4, -56], fov: 44 },
  { id: 'lab', position: [24, 12, -64], target: [44, 5, -90], fov: 40 },
  { id: 'experiments', position: [52, 14, -88], target: [74, 5, -114], fov: 42 },
  { id: 'garden', position: [-8, 11, -108], target: [-34, 3, -134], fov: 46 },
  { id: 'contact', position: [14, 26, -142], target: [0, 34, -184], fov: 38 }
]

export const SECTION_ORDER = CAMERA_PATH.map(point => point.id)
const HOME = CAMERA_PATH[0] as Waypoint

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function smoothstep(t: number) {
  const x = Math.min(1, Math.max(0, t))
  return x * x * (3 - 2 * x)
}

export function cameraFromProgress(progress: number): Waypoint {
  const max = CAMERA_PATH.length - 1
  const scaled = Math.min(max, Math.max(0, progress * max))
  const index = Math.min(Math.floor(scaled), max - 1)
  const t = smoothstep(scaled - index)
  const a = CAMERA_PATH[index] ?? HOME
  const b = CAMERA_PATH[index + 1] ?? a
  return {
    id: t < 0.5 ? a.id : b.id,
    position: [
      lerp(a.position[0], b.position[0], t),
      lerp(a.position[1], b.position[1], t),
      lerp(a.position[2], b.position[2], t)
    ],
    target: [
      lerp(a.target[0], b.target[0], t),
      lerp(a.target[1], b.target[1], t),
      lerp(a.target[2], b.target[2], t)
    ],
    fov: lerp(a.fov, b.fov, t)
  }
}

export function waypointById(id: string): Waypoint {
  return CAMERA_PATH.find(point => point.id === id) ?? HOME
}
