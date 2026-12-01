import * as THREE from 'three'
import { palette } from './colors'
import { DISTRICTS } from './cameraPath'
import { mulberry32, inReservedCell } from './prng'
import { cityDensity, type QualityTier } from './quality'
import { createGridTexture, createSignTexture, createWindowTexture } from './textures'

export interface Vehicle {
  mesh: THREE.Object3D
  curve: THREE.CatmullRomCurve3
  speed: number
  t: number
}

export interface CityWorld {
  root: THREE.Group
  vehicles: Vehicle[]
  particles: THREE.Points | null
  skillFloors: THREE.Mesh[]
  projectBuildings: THREE.Object3D[]
  serviceSigns: THREE.Object3D[]
  contactTower: THREE.Object3D
  contactRings: THREE.Mesh[]
  architectureStack: THREE.Mesh[]
  metroStations: THREE.Mesh[]
  interactives: THREE.Object3D[]
  windowMaterials: THREE.MeshStandardMaterial[]
  streetLights: THREE.PointLight[]
  hemi: THREE.HemisphereLight
  sun: THREE.DirectionalLight
  fill: THREE.DirectionalLight
  ambient: THREE.AmbientLight
  bobbers: THREE.Object3D[]
  gardenNodes: THREE.Object3D[]
  dataPackets: THREE.Mesh[]
  packetPaths: THREE.Vector3[][]
}

function buildingMaterial(map: THREE.Texture, emissiveMap: THREE.Texture, color: number = palette.building) {
  const material = new THREE.MeshStandardMaterial({
    color,
    map,
    emissive: 0xffffff,
    emissiveMap,
    emissiveIntensity: 0.85,
    roughness: 0.86,
    metalness: 0.12
  })
  return material
}

function box(w: number, h: number, d: number) {
  const geometry = new THREE.BoxGeometry(w, h, d)
  geometry.translate(0, h / 2, 0)
  return geometry
}

export function buildCity(scene: THREE.Scene, quality: QualityTier): CityWorld {
  const density = cityDensity(quality)
  const rand = mulberry32(42)
  const root = new THREE.Group()
  scene.add(root)

  const windowTex = createWindowTexture()
  const gridTex = createGridTexture()
  const windowMaterials: THREE.MeshStandardMaterial[] = []
  const interactives: THREE.Object3D[] = []
  const bobbers: THREE.Object3D[] = []
  const streetLights: THREE.PointLight[] = []

  const ambient = new THREE.AmbientLight(0x9aa8b8, 0.16)
  const hemi = new THREE.HemisphereLight(0x1b2838, 0x07090d, 0.55)
  const sun = new THREE.DirectionalLight(0xd7e4f5, 0.32)
  sun.position.set(48, 90, 36)
  const fill = new THREE.DirectionalLight(palette.blue, 0.12)
  fill.position.set(-40, 30, -20)
  scene.add(ambient, hemi, sun, fill)

  if (density.shadows) {
    sun.castShadow = true
    sun.shadow.mapSize.set(1024, 1024)
    sun.shadow.camera.near = 10
    sun.shadow.camera.far = 260
    sun.shadow.camera.left = -90
    sun.shadow.camera.right = 90
    sun.shadow.camera.top = 90
    sun.shadow.camera.bottom = -90
  }

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(520, 560),
    new THREE.MeshStandardMaterial({
      color: palette.road,
      map: gridTex,
      roughness: 0.92,
      metalness: 0.08
    })
  )
  ground.rotation.x = -Math.PI / 2
  ground.position.set(0, 0, -70)
  ground.receiveShadow = true
  root.add(ground)

  addRoads(root)

  const matA = buildingMaterial(windowTex, windowTex, palette.building)
  windowMaterials.push(matA)

  const geo = new THREE.BoxGeometry(1, 1, 1)
  geo.translate(0, 0.5, 0)
  const maxCount = quality === 'high' ? 260 : quality === 'medium' ? 140 : 70
  const mesh = new THREE.InstancedMesh(geo, matA, maxCount)
  mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage)
  mesh.castShadow = density.shadows
  mesh.receiveShadow = density.shadows
  const dummy = new THREE.Object3D()
  let count = 0
  for (let ix = -11; ix <= 11; ix += 1) {
    for (let iz = -18; iz <= 8; iz += 1) {
      if (count >= maxCount) break
      if (rand() > density.buildings) continue
      const x = ix * 9 + (rand() - 0.5) * 2.4
      const z = iz * 9 + (rand() - 0.5) * 2.4
      if (inReservedCell(x, z)) continue
      if (Math.abs(x) < 5 && (z > -90 && z < 20)) continue
      const h = 3 + rand() * (quality === 'low' ? 10 : 18)
      dummy.position.set(x, 0, z)
      dummy.scale.set(3.2 + rand() * 3.4, h, 3.2 + rand() * 3.2)
      dummy.rotation.y = (rand() - 0.5) * 0.08
      dummy.updateMatrix()
      mesh.setMatrixAt(count, dummy.matrix)
      count += 1
    }
  }
  mesh.count = count
  root.add(mesh)

  const skillFloors = addSkillTower(root, windowMaterials, interactives)
  const architectureStack = addArchitectureDistrict(root, interactives, bobbers)
  const projectBuildings = addProjectDistrict(root, windowMaterials, interactives, bobbers)
  const { stations: metroStations } = addMetro(root, interactives)
  const serviceSigns = addServices(root, interactives, bobbers)
  addLab(root, interactives, bobbers)
  addExperiments(root, interactives, bobbers)
  const gardenNodes = addGarden(root, density.trees)
  const { tower: contactTower, rings: contactRings } = addContactTower(root, interactives)
  addPlaza(root)
  addTrees(root, rand, density.trees)
  addStreetLamps(root, streetLights, quality, rand)
  const vehicles = addVehicles(root, quality)
  const particles = density.particles ? addParticles(root, density.particles) : null
  const { packets: dataPackets, paths: packetPaths } = addDataPackets(root)

  addStars(scene, quality)

  return {
    root,
    vehicles,
    particles,
    skillFloors,
    projectBuildings,
    serviceSigns,
    contactTower,
    contactRings,
    architectureStack,
    metroStations,
    interactives,
    windowMaterials,
    streetLights,
    hemi,
    sun,
    fill,
    ambient,
    bobbers,
    gardenNodes,
    dataPackets,
    packetPaths
  }
}

function addRoads(root: THREE.Group) {
  const mat = new THREE.MeshStandardMaterial({ color: 0x080b10, roughness: 0.78, metalness: 0.2 })
  const line = new THREE.MeshStandardMaterial({
    color: 0xcdd6e2,
    emissive: 0x4d9fff,
    emissiveIntensity: 0.18,
    roughness: 0.4
  })

  const avenues: Array<[number, number, number, number, number, number]> = [
    [8, 0.04, 360, 0, 0.02, -70],
    [360, 0.04, 8, 0, 0.02, 8],
    [360, 0.04, 7, 0, 0.02, -46],
    [7, 0.04, 220, 62, 0.02, -40],
    [7, 0.04, 180, -50, 0.02, -40],
    [220, 0.04, 7, 0, 0.02, -78],
    [180, 0.04, 6, -20, 0.02, -132]
  ]

  for (const [w, h, d, x, y, z] of avenues) {
    const road = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)
    road.position.set(x, y, z)
    root.add(road)
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w, 0.18) === 0.18 && w < 12 ? 0.16 : Math.min(w, d) < 12 ? 0.16 : w * 0.01, 0.02, Math.min(d, 0.18) === 0.18 && d < 12 ? d : d * 0.01), line)
    if (w > d) {
      stripe.geometry.dispose()
      stripe.geometry = new THREE.BoxGeometry(w * 0.7, 0.03, 0.16)
    } else {
      stripe.geometry.dispose()
      stripe.geometry = new THREE.BoxGeometry(0.16, 0.03, d * 0.7)
    }
    stripe.position.set(x, 0.05, z)
    root.add(stripe)
  }

  const bridge = new THREE.Mesh(
    new THREE.BoxGeometry(18, 0.6, 6),
    new THREE.MeshStandardMaterial({ color: 0x1b2330, metalness: 0.35, roughness: 0.45 })
  )
  bridge.position.set(0, 4.2, -78)
  root.add(bridge)
}

function addPlaza(root: THREE.Group) {
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(11, 0.18, 8, 28),
    new THREE.MeshStandardMaterial({
      color: palette.blue,
      emissive: palette.blue,
      emissiveIntensity: 0.35,
      metalness: 0.4,
      roughness: 0.35
    })
  )
  ring.rotation.x = Math.PI / 2
  ring.position.set(0, 0.2, 8)
  root.add(ring)

  const monument = new THREE.Mesh(
    box(2.2, 14, 2.2),
    new THREE.MeshStandardMaterial({
      color: 0x1c2430,
      emissive: palette.blue,
      emissiveIntensity: 0.22,
      metalness: 0.3,
      roughness: 0.4
    })
  )
  monument.position.set(0, 0, 8)
  root.add(monument)

  const cap = new THREE.Mesh(
    new THREE.ConeGeometry(1.6, 3.2, 4),
    new THREE.MeshStandardMaterial({ color: 0xeff3f8, emissive: 0xeff3f8, emissiveIntensity: 0.12 })
  )
  cap.position.set(0, 15.4, 8)
  root.add(cap)
}

function addSkillTower(root: THREE.Group, mats: THREE.MeshStandardMaterial[], interactives: THREE.Object3D[]) {
  const { x, z } = DISTRICTS.skills
  const floors: THREE.Mesh[] = []
  const ids = ['javascript', 'react', 'node', 'express', 'mongodb', 'vue']
  const accents = [0xf59e0b, 0x4d9fff, 0x34d399, 0x8d96a5, 0x4d9fff, 0x34d399]

  const podium = new THREE.Mesh(
    box(16, 1.4, 16),
    new THREE.MeshStandardMaterial({ color: 0x121821, metalness: 0.2, roughness: 0.7 })
  )
  podium.position.set(x, 0, z)
  root.add(podium)

  for (let i = 0; i < 6; i += 1) {
    const material = new THREE.MeshStandardMaterial({
      color: 0x171e28,
      emissive: accents[i],
      emissiveIntensity: 0.12,
      metalness: 0.28,
      roughness: 0.42
    })
    mats.push(material)
    const floor = new THREE.Mesh(box(10 - i * 0.35, 6.4, 10 - i * 0.35), material)
    floor.position.set(x, 1.4 + i * 6.6, z)
    floor.userData = { type: 'skill', id: ids[i], cursor: 'explore' }
    floor.castShadow = true
    root.add(floor)
    floors.push(floor)
    interactives.push(floor)

    const band = new THREE.Mesh(
      new THREE.BoxGeometry(10.4 - i * 0.35, 0.18, 10.4 - i * 0.35),
      new THREE.MeshStandardMaterial({ color: accents[i], emissive: accents[i], emissiveIntensity: 0.4 })
    )
    band.position.set(x, 1.4 + i * 6.6 + 6.4, z)
    root.add(band)
  }

  const spire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.4, 10, 6),
    new THREE.MeshStandardMaterial({ color: palette.white, emissive: palette.blue, emissiveIntensity: 0.5 })
  )
  spire.position.set(x, 48, z)
  root.add(spire)
  return floors
}

function addArchitectureDistrict(root: THREE.Group, interactives: THREE.Object3D[], bobbers: THREE.Object3D[]) {
  const { x, z } = DISTRICTS.about
  const layers = [
    { id: 'client', color: 0xf5f7fa, h: 1.6, w: 14 },
    { id: 'frontend', color: 0x4d9fff, h: 2.2, w: 12 },
    { id: 'api', color: 0x8d96a5, h: 1.8, w: 10 },
    { id: 'server', color: 0x34d399, h: 2.4, w: 8.5 },
    { id: 'database', color: 0xf59e0b, h: 1.5, w: 7 }
  ]
  const stack: THREE.Mesh[] = []
  let y = 0
  for (const layer of layers) {
    const material = new THREE.MeshStandardMaterial({
      color: 0x151a22,
      emissive: layer.color,
      emissiveIntensity: 0.28,
      metalness: 0.25,
      roughness: 0.46
    })
    const mesh = new THREE.Mesh(box(layer.w, layer.h, 8), material)
    mesh.position.set(x, y, z)
    mesh.userData = { type: 'arch', id: layer.id, cursor: 'explore' }
    root.add(mesh)
    stack.push(mesh)
    interactives.push(mesh)
    y += layer.h + 0.55
  }
  const sign = makeSign('ARCHITECTURE', 'DISTRICT 01', '#4D9FFF')
  sign.position.set(x + 12, 8, z + 6)
  root.add(sign)
  bobbers.push(sign)
  return stack
}

function addProjectDistrict(
  root: THREE.Group,
  mats: THREE.MeshStandardMaterial[],
  interactives: THREE.Object3D[],
  bobbers: THREE.Object3D[]
) {
  const { x, z } = DISTRICTS.projects
  const configs = [
    { id: 'ecommerce-platform', w: 8, h: 12, d: 6, ox: -12, oz: 6, accent: 0x4d9fff },
    { id: 'saas-application', w: 6, h: 16, d: 6, ox: 0, oz: 8, accent: 0x34d399 },
    { id: 'operations-dashboard', w: 10, h: 8, d: 7, ox: 12, oz: 4, accent: 0xf59e0b },
    { id: 'creative-web-experience', w: 5, h: 20, d: 5, ox: -8, oz: -10, accent: 0xa78bfa },
    { id: 'fullstack-application', w: 7, h: 14, d: 7, ox: 8, oz: -8, accent: 0x4d9fff }
  ]
  const buildings: THREE.Object3D[] = []

  for (const config of configs) {
    const group = new THREE.Group()
    const material = new THREE.MeshStandardMaterial({
      color: 0x161d27,
      emissive: config.accent,
      emissiveIntensity: 0.16,
      metalness: 0.22,
      roughness: 0.5
    })
    mats.push(material)
    const body = new THREE.Mesh(box(config.w, config.h, config.d), material)
    group.add(body)
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(config.w * 0.72, config.h * 0.45),
      new THREE.MeshStandardMaterial({
        color: config.accent,
        emissive: config.accent,
        emissiveIntensity: 0.55,
        roughness: 0.3
      })
    )
    screen.position.set(0, config.h * 0.62, config.d / 2 + 0.05)
    group.add(screen)
    group.position.set(x + config.ox, 0, z + config.oz)
    group.userData = { type: 'project', id: config.id, cursor: 'view' }
    body.userData = group.userData
    screen.userData = group.userData
    root.add(group)
    buildings.push(group)
    interactives.push(group, body, screen)
  }

  const a = buildings[4]
  const wing = new THREE.Mesh(
    box(10, 2, 2),
    new THREE.MeshStandardMaterial({ color: 0x4d9fff, emissive: 0x4d9fff, emissiveIntensity: 0.35 })
  )
  wing.position.set(x + 8, 8, z - 2)
  root.add(wing)

  const sign = makeSign('APPLICATIONS', 'DISTRICT 03', '#34D399')
  sign.position.set(x - 18, 10, z + 14)
  root.add(sign)
  bobbers.push(sign)
  void a
  return buildings
}

function addMetro(root: THREE.Group, interactives: THREE.Object3D[]) {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-70, 1.2, -62),
    new THREE.Vector3(-36, 1.2, -72),
    new THREE.Vector3(0, 1.4, -78),
    new THREE.Vector3(34, 1.2, -84),
    new THREE.Vector3(68, 1.2, -92)
  ])
  const tube = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 40, 0.22, 6, false),
    new THREE.MeshStandardMaterial({
      color: palette.blue,
      emissive: palette.blue,
      emissiveIntensity: 0.55,
      metalness: 0.4,
      roughness: 0.25
    })
  )
  root.add(tube)

  const ids = ['start', 'learning', 'first-project', 'freelance', 'professional', 'current', 'next']
  const stations: THREE.Mesh[] = []
  for (let i = 0; i < ids.length; i += 1) {
    const t = i / (ids.length - 1)
    const point = curve.getPointAt(t)
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(1.3, 1.3, 0.4, 10),
      new THREE.MeshStandardMaterial({
        color: 0x151a22,
        emissive: palette.emerald,
        emissiveIntensity: 0.28
      })
    )
    mesh.position.copy(point)
    mesh.position.y = 1.3
    mesh.userData = { type: 'station', id: ids[i], cursor: 'explore' }
    root.add(mesh)
    stations.push(mesh)
    interactives.push(mesh)
  }
  return { stations, curve }
}

function addServices(root: THREE.Group, interactives: THREE.Object3D[], bobbers: THREE.Object3D[]) {
  const { x, z } = DISTRICTS.services
  const labels = [
    ['01', 'FRONTEND'],
    ['02', 'FULL-STACK'],
    ['03', 'REACT'],
    ['04', 'VUE'],
    ['05', 'API'],
    ['06', 'WEB APPS']
  ]
  const signs: THREE.Object3D[] = []
  labels.forEach((label, index) => {
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 5.5, 6),
      new THREE.MeshStandardMaterial({ color: 0x9aa3ad, metalness: 0.6, roughness: 0.3 })
    )
    const board = makeSign(label[1] ?? '', label[0] ?? '', index % 2 ? '#34D399' : '#4D9FFF')
    board.scale.setScalar(0.45)
    const group = new THREE.Group()
    pole.position.y = 2.75
    board.position.set(0, 5.6, 0)
    group.add(pole, board)
    group.position.set(x - 12 + index * 5.2, 0, z + (index % 2) * 3)
    group.userData = { type: 'service', id: ['frontend', 'fullstack', 'react', 'vue', 'api', 'webapps'][index], cursor: 'explore' }
    board.userData = group.userData
    root.add(group)
    signs.push(group)
    interactives.push(group, board)
    bobbers.push(board)
  })
  return signs
}

function addLab(root: THREE.Group, interactives: THREE.Object3D[], bobbers: THREE.Object3D[]) {
  const { x, z } = DISTRICTS.lab
  const body = new THREE.Mesh(
    box(14, 8, 10),
    new THREE.MeshStandardMaterial({ color: 0x121820, emissive: 0x4d9fff, emissiveIntensity: 0.14, metalness: 0.2 })
  )
  body.position.set(x, 0, z)
  body.userData = { type: 'lab', id: 'lab', cursor: 'explore' }
  root.add(body)
  interactives.push(body)
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 5.2),
    new THREE.MeshStandardMaterial({ color: 0x0b1118, emissive: 0x34d399, emissiveIntensity: 0.35 })
  )
  screen.position.set(x, 5.2, z + 5.05)
  root.add(screen)
  const sign = makeSign('THE CODE LAB', 'DISTRICT 07', '#34D399')
  sign.position.set(x, 12, z)
  root.add(sign)
  bobbers.push(sign)
}

function addExperiments(root: THREE.Group, interactives: THREE.Object3D[], bobbers: THREE.Object3D[]) {
  const { x, z } = DISTRICTS.experiments
  const forms = [
    new THREE.IcosahedronGeometry(1.4, 0),
    new THREE.TorusGeometry(1.2, 0.28, 8, 16),
    new THREE.OctahedronGeometry(1.5),
    new THREE.ConeGeometry(1.2, 2.4, 5),
    new THREE.TetrahedronGeometry(1.6)
  ]
  const ids = ['shader', 'particles', 'ui', 'spatial', 'type']
  forms.forEach((geometry, index) => {
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({
        color: 0x1a2230,
        emissive: index % 2 ? palette.emerald : palette.blue,
        emissiveIntensity: 0.4,
        metalness: 0.35,
        roughness: 0.3
      })
    )
    mesh.position.set(x - 8 + index * 4.2, 2.4, z)
    mesh.userData = { type: 'experiment', id: ids[index], cursor: 'explore' }
    root.add(mesh)
    interactives.push(mesh)
    bobbers.push(mesh)
  })
}

function addGarden(root: THREE.Group, treeAmount: number) {
  const { x, z } = DISTRICTS.garden
  const nodes: THREE.Object3D[] = []
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x1c2420 })
  const leafMat = new THREE.MeshStandardMaterial({
    color: 0x0d1f18,
    emissive: palette.emerald,
    emissiveIntensity: 0.28,
    roughness: 0.7
  })
  const count = Math.round(18 * treeAmount)
  for (let i = 0; i < count; i += 1) {
    const group = new THREE.Group()
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 2.2, 5), trunkMat)
    trunk.position.y = 1.1
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.3 + (i % 3) * 0.2, 3.4, 6), leafMat)
    canopy.position.y = 3.4
    group.add(trunk, canopy)
    const angle = (i / count) * Math.PI * 2
    const radius = 6 + (i % 5) * 2.1
    group.position.set(x + Math.cos(angle) * radius, 0, z + Math.sin(angle) * radius)
    root.add(group)
    nodes.push(group)
  }
  const path = new THREE.Mesh(
    new THREE.TorusGeometry(7.5, 0.12, 8, 24, Math.PI * 1.4),
    new THREE.MeshStandardMaterial({ color: palette.emerald, emissive: palette.emerald, emissiveIntensity: 0.35 })
  )
  path.rotation.x = -Math.PI / 2
  path.position.set(x, 0.08, z)
  root.add(path)
  return nodes
}

function addContactTower(root: THREE.Group, interactives: THREE.Object3D[]) {
  const { x, z } = DISTRICTS.contact
  const group = new THREE.Group()
  const body = new THREE.Mesh(
    box(10, 42, 10),
    new THREE.MeshStandardMaterial({
      color: 0x151b24,
      emissive: palette.blue,
      emissiveIntensity: 0.18,
      metalness: 0.28,
      roughness: 0.4
    })
  )
  group.add(body)
  const rings: THREE.Mesh[] = []
  for (let i = 0; i < 3; i += 1) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(6 + i * 1.4, 0.12, 6, 20),
      new THREE.MeshStandardMaterial({
        color: palette.blue,
        emissive: palette.blue,
        emissiveIntensity: 0.6,
        transparent: true,
        opacity: 0.85
      })
    )
    ring.position.y = 44 + i * 3.2
    ring.rotation.x = Math.PI / 2
    group.add(ring)
    rings.push(ring)
  }
  const needle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.5, 16, 6),
    new THREE.MeshStandardMaterial({ color: palette.white, emissive: palette.white, emissiveIntensity: 0.4 })
  )
  needle.position.y = 50
  group.add(needle)
  group.position.set(x, 0, z)
  group.userData = { type: 'contact', id: 'contact', cursor: 'go' }
  body.userData = group.userData
  root.add(group)
  interactives.push(group, body)
  const sign = makeSign("LET'S BUILD SOMETHING.", 'COMMUNICATION HUB', '#4D9FFF')
  sign.position.set(x + 14, 18, z + 8)
  root.add(sign)
  return { tower: group, rings }
}

function addTrees(root: THREE.Group, rand: () => number, amount: number) {
  const leaf = new THREE.MeshStandardMaterial({ color: 0x15221c, emissive: 0x0b3d2a, emissiveIntensity: 0.08 })
  const geo = new THREE.ConeGeometry(1.1, 2.8, 5)
  const count = Math.round(40 * amount)
  const mesh = new THREE.InstancedMesh(geo, leaf, count)
  const dummy = new THREE.Object3D()
  let n = 0
  while (n < count) {
    const x = (rand() - 0.5) * 180
    const z = -20 - rand() * 160
    if (inReservedCell(x, z) && rand() > 0.2) continue
    dummy.position.set(x, 1.4, z)
    dummy.scale.setScalar(0.7 + rand() * 0.8)
    dummy.updateMatrix()
    mesh.setMatrixAt(n, dummy.matrix)
    n += 1
  }
  root.add(mesh)
}

function addStreetLamps(root: THREE.Group, lights: THREE.PointLight[], quality: QualityTier, rand: () => number) {
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x8b939e, metalness: 0.65, roughness: 0.3 })
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0xf2efe6,
    emissive: 0xf2efe6,
    emissiveIntensity: 0.8
  })
  const count = quality === 'high' ? 28 : quality === 'medium' ? 14 : 6
  for (let i = 0; i < count; i += 1) {
    const side = i % 2 === 0 ? 5.2 : -5.2
    const z = 40 - i * 8.5
    const x = side + (rand() - 0.5)
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.6, 5), poleMat)
    pole.position.set(x, 2.3, z)
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), glowMat)
    lamp.position.set(x, 4.7, z)
    root.add(pole, lamp)
    if (quality === 'high' && i % 4 === 0) {
      const light = new THREE.PointLight(0xffe6c2, 0.55, 16, 2)
      light.position.set(x, 4.6, z)
      root.add(light)
      lights.push(light)
    }
  }
}

function addVehicles(root: THREE.Group, quality: QualityTier): Vehicle[] {
  const count = cityDensity(quality).vehicles
  const curves = [
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-80, 0.6, 8),
      new THREE.Vector3(-20, 0.6, 8),
      new THREE.Vector3(20, 0.6, 8),
      new THREE.Vector3(90, 0.6, 8)
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.6, 70),
      new THREE.Vector3(0, 0.6, 10),
      new THREE.Vector3(0, 0.6, -46),
      new THREE.Vector3(0, 0.6, -120),
      new THREE.Vector3(0, 0.6, -190)
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(62, 0.6, 30),
      new THREE.Vector3(62, 0.6, -22),
      new THREE.Vector3(62, 0.6, -80)
    ])
  ]
  const vehicles: Vehicle[] = []
  const colors = [palette.blue, palette.white, palette.orange, palette.emerald]
  for (let i = 0; i < count; i += 1) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.5, 0.8),
      new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        emissive: colors[i % colors.length],
        emissiveIntensity: 0.25
      })
    )
    root.add(mesh)
    vehicles.push({
      mesh,
      curve: curves[i % curves.length] as THREE.CatmullRomCurve3,
      speed: 0.04 + (i % 5) * 0.01,
      t: i / Math.max(1, count)
    })
  }
  return vehicles
}

function addParticles(root: THREE.Group, count: number) {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 180
    positions[i * 3 + 1] = 2 + Math.random() * 50
    positions[i * 3 + 2] = -20 - Math.random() * 180
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const points = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      color: 0x9ec4ff,
      size: 0.22,
      transparent: true,
      opacity: 0.45,
      depthWrite: false
    })
  )
  root.add(points)
  return points
}

function addStars(scene: THREE.Scene, quality: QualityTier) {
  if (quality === 'low') return
  const count = quality === 'high' ? 220 : 90
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i += 1) {
    const phi = Math.random() * Math.PI * 2
    const theta = Math.random() * Math.PI * 0.42
    const r = 220
    positions[i * 3] = r * Math.sin(theta) * Math.cos(phi)
    positions[i * 3 + 1] = 40 + r * Math.cos(theta)
    positions[i * 3 + 2] = r * Math.sin(theta) * Math.sin(phi) - 40
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const stars = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({ color: 0xf5f7fa, size: 0.7, transparent: true, opacity: 0.55 })
  )
  stars.name = 'stars'
  scene.add(stars)
}

function addDataPackets(root: THREE.Group) {
  const { x, z } = DISTRICTS.projects
  const paths = [
    [new THREE.Vector3(x + 8, 2, z - 8), new THREE.Vector3(x + 8, 6, z - 8), new THREE.Vector3(x + 8, 12, z - 8)],
    [new THREE.Vector3(-54, 1, -6), new THREE.Vector3(-54, 5, -6), new THREE.Vector3(-54, 10, -6)]
  ]
  const packets: THREE.Mesh[] = []
  for (let i = 0; i < 6; i += 1) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.28, 0.28),
      new THREE.MeshStandardMaterial({
        color: palette.blue,
        emissive: palette.blue,
        emissiveIntensity: 0.8
      })
    )
    root.add(mesh)
    packets.push(mesh)
  }
  return { packets, paths }
}

function makeSign(title: string, subtitle: string, accent: string) {
  const texture = createSignTexture(title, subtitle, accent)
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 5),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true })
  )
  return mesh
}
