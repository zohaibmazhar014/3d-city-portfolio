import * as THREE from 'three'
import { buildCity, type CityWorld } from './buildCity'
import { cameraFromProgress, waypointById, type Waypoint } from './cameraPath'
import { palette } from './colors'
import { pixelRatioFor, type QualityTier } from './quality'
import type { CursorKind } from './types'

export type { CursorKind }

const NIGHT_FOG = new THREE.Color(palette.nightFog)
const DAY_FOG = new THREE.Color(palette.dayFog)
const NIGHT_SKY = new THREE.Color(palette.nightSky)
const DAY_SKY = new THREE.Color(palette.daySky)
const SUN_DAY = new THREE.Color(0xfff4e0)
const SUN_NIGHT = new THREE.Color(0xd7e4f5)

export interface EngineHandlers {
  onHover?: (id: string | null, cursor: CursorKind) => void
  onClick?: (id: string, type: string) => void
  onReady?: () => void
}

export class CityEngine {
  renderer: THREE.WebGLRenderer
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  world: CityWorld
  quality: QualityTier
  reducedMotion: boolean
  lightsOn = 0
  dayMix = 0
  targetDay = 0
  intro = 0
  progress = 0
  sectionId = 'home'
  hovered: THREE.Object3D | null = null
  running = false
  visible = true
  private raf = 0
  private clock = new THREE.Clock()
  private camPos = new THREE.Vector3()
  private camTarget = new THREE.Vector3()
  private look = new THREE.Vector3()
  private raycaster = new THREE.Raycaster()
  private pointer = new THREE.Vector2(-10, -10)
  private handlers: EngineHandlers
  private packetT: number[] = []
  private disposed = false
  private tmp = new THREE.Vector3()
  private lookAhead = new THREE.Vector3()
  private pointerDirty = false
  private envDirty = true
  private lastFov = 46
  private pickClock = 0
  private wasContactHover = false

  constructor(canvas: HTMLCanvasElement, quality: QualityTier, reducedMotion: boolean, handlers: EngineHandlers = {}) {
    this.quality = quality
    this.reducedMotion = reducedMotion
    this.handlers = handlers

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: quality === 'high',
      powerPreference: quality === 'high' ? 'high-performance' : 'low-power',
      alpha: false,
      stencil: false,
      depth: true
    })
    this.renderer.setPixelRatio(pixelRatioFor(quality))
    this.renderer.setSize(canvas.clientWidth || window.innerWidth, canvas.clientHeight || window.innerHeight, false)
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.05
    this.renderer.shadowMap.enabled = quality === 'high'
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap

    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color(palette.nightSky)
    this.scene.fog = new THREE.FogExp2(palette.nightFog, 0.011)

    this.camera = new THREE.PerspectiveCamera(46, 1, 0.4, 480)
    const start = waypointById('home')
    this.camera.position.set(start.position[0], start.position[1] + 8, start.position[2] + 18)
    this.camPos.copy(this.camera.position)
    this.camTarget.set(start.target[0], start.target[1], start.target[2])
    this.look.copy(this.camTarget)
    this.camera.lookAt(this.look)

    this.world = buildCity(this.scene, quality)
    this.packetT = this.world.dataPackets.map((_, i) => i * 0.16)

    this.resize()
    this.handlers.onReady?.()
  }

  setProgress(progress: number) {
    this.progress = progress
  }

  setSection(id: string) {
    this.sectionId = id
  }

  setDay(isDay: boolean) {
    this.targetDay = isDay ? 1 : 0
    this.envDirty = true
  }

  setReducedMotion(value: boolean) {
    this.reducedMotion = value
  }

  setPointer(nx: number, ny: number) {
    this.pointer.set(nx, ny)
    this.pointerDirty = true
  }

  focusProject(slug: string) {
    const building = this.world.projectBuildings.find(item => item.userData.id === slug)
    if (!building) return
    const pos = new THREE.Vector3()
    building.getWorldPosition(pos)
    this.camPos.set(pos.x - 16, pos.y + 12, pos.z + 22)
    this.camTarget.set(pos.x, pos.y + 6, pos.z)
  }

  start() {
    if (this.running) return
    this.running = true
    this.clock.start()
    this.loop()
  }

  stop() {
    this.running = false
    cancelAnimationFrame(this.raf)
  }

  setVisible(visible: boolean) {
    this.visible = visible
    if (visible && this.running) this.loop()
  }

  resize() {
    const canvas = this.renderer.domElement
    const width = canvas.clientWidth || window.innerWidth
    const height = canvas.clientHeight || window.innerHeight
    this.camera.aspect = width / Math.max(1, height)
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(width, height, false)
  }

  private loop = () => {
    if (!this.running || this.disposed) return
    this.raf = requestAnimationFrame(this.loop)
    if (!this.visible) return
    const dt = Math.min(0.05, this.clock.getDelta())
    this.update(dt)
    this.renderer.render(this.scene, this.camera)
  }

  private update(dt: number) {
    const motion = this.reducedMotion ? 0 : 1
    this.lightsOn = THREE.MathUtils.damp(this.lightsOn, 1, 1.6, dt)
    this.intro = THREE.MathUtils.damp(this.intro, 1, 1.1, dt)
    this.dayMix = THREE.MathUtils.damp(this.dayMix, this.targetDay, 1.4, dt)

    const waypoint = cameraFromProgress(this.progress)
    const introLift = (1 - this.intro) * 16 * motion
    const targetPos = this.tmp.set(waypoint.position[0], waypoint.position[1] + introLift, waypoint.position[2] + (1 - this.intro) * 14)
    const damp = this.reducedMotion ? 8 : 2.2
    this.camPos.x = THREE.MathUtils.damp(this.camPos.x, targetPos.x, damp, dt)
    this.camPos.y = THREE.MathUtils.damp(this.camPos.y, targetPos.y, damp, dt)
    this.camPos.z = THREE.MathUtils.damp(this.camPos.z, targetPos.z, damp, dt)
    this.camTarget.x = THREE.MathUtils.damp(this.camTarget.x, waypoint.target[0], damp, dt)
    this.camTarget.y = THREE.MathUtils.damp(this.camTarget.y, waypoint.target[1], damp, dt)
    this.camTarget.z = THREE.MathUtils.damp(this.camTarget.z, waypoint.target[2], damp, dt)
    this.camera.position.copy(this.camPos)
    this.look.lerp(this.camTarget, this.reducedMotion ? 1 : 0.08)
    this.camera.lookAt(this.look)
    const nextFov = THREE.MathUtils.damp(this.camera.fov, waypoint.fov, 2, dt)
    if (Math.abs(nextFov - this.lastFov) > 0.04) {
      this.camera.fov = nextFov
      this.lastFov = nextFov
      this.camera.updateProjectionMatrix()
    }

    if (this.lightsOn < 0.995 || Math.abs(this.dayMix - this.targetDay) > 0.002) this.envDirty = true
    if (this.envDirty) this.applyEnvironment()
    this.animateCity(dt, motion)
    this.pickClock += 1
    if (this.pointerDirty || this.pickClock % 3 === 0) this.pick()
  }

  private applyEnvironment() {
    const night = 1 - this.dayMix
    const fog = this.scene.fog as THREE.FogExp2
    fog.color.lerpColors(NIGHT_FOG, DAY_FOG, this.dayMix)
    ;(this.scene.background as THREE.Color).lerpColors(NIGHT_SKY, DAY_SKY, this.dayMix)
    fog.density = 0.011 - this.dayMix * 0.004
    this.world.ambient.intensity = 0.16 + this.dayMix * 0.42
    this.world.hemi.intensity = 0.5 + this.dayMix * 0.5
    this.world.sun.intensity = 0.28 + this.dayMix * 0.85
    this.world.sun.color.lerpColors(SUN_NIGHT, SUN_DAY, this.dayMix)
    this.world.fill.intensity = 0.12 * night * this.lightsOn
    for (const material of this.world.windowMaterials) {
      material.emissiveIntensity = (0.15 + 0.75 * night) * this.lightsOn
    }
    for (const light of this.world.streetLights) {
      light.intensity = 0.55 * night * this.lightsOn
    }
    const stars = this.scene.getObjectByName('stars')
    if (stars) stars.visible = night > 0.25
    if (this.lightsOn > 0.995 && Math.abs(this.dayMix - this.targetDay) <= 0.002) this.envDirty = false
  }

  private animateCity(dt: number, motion: number) {
    const t = this.clock.elapsedTime
    if (motion) {
      for (const vehicle of this.world.vehicles) {
        vehicle.t = (vehicle.t + dt * vehicle.speed) % 1
        vehicle.curve.getPointAt(vehicle.t, this.tmp)
        vehicle.curve.getPointAt((vehicle.t + 0.01) % 1, this.lookAhead)
        vehicle.mesh.position.copy(this.tmp)
        vehicle.mesh.lookAt(this.lookAhead)
      }
      if (this.world.particles) {
        this.world.particles.rotation.y = t * 0.01
      }
      this.world.bobbers.forEach((obj, i) => {
        obj.position.y += Math.sin(t * 0.8 + i) * 0.004
        obj.rotation.y += dt * 0.15 * (i % 2 ? 1 : -0.4)
      })
      this.world.contactRings.forEach((ring, i) => {
        ring.scale.setScalar(1 + Math.sin(t * 0.9 + i) * 0.05)
        ring.rotation.z = t * 0.2 * (i + 1)
        const mat = ring.material as THREE.MeshStandardMaterial
        mat.opacity = 0.35 + 0.35 * this.lightsOn
      })
    }

    this.world.skillFloors.forEach((floor, i) => {
      const active = this.sectionId === 'skills' && Math.floor(this.progress * 10) % 6 === i
      const hover = this.hovered?.userData.id === floor.userData.id
      const mat = floor.material as THREE.MeshStandardMaterial
      const target = hover || active ? 0.7 : 0.12
      mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, target * this.lightsOn, 4, dt)
    })

    this.world.projectBuildings.forEach((building) => {
      const hover = this.hovered?.userData.id === building.userData.id
      building.scale.y = THREE.MathUtils.damp(building.scale.y, hover ? 1.06 : 1, 6, dt)
    })

    this.world.dataPackets.forEach((packet, i) => {
      const path = this.world.packetPaths[i % this.world.packetPaths.length]
      if (!path || path.length < 2) return
      this.packetT[i] = ((this.packetT[i] ?? 0) + dt * 0.25) % 1
      const a = path[0]
      const b = path[path.length - 1]
      if (!a || !b) return
      packet.position.lerpVectors(a, b, this.packetT[i] ?? 0)
      packet.visible = this.lightsOn > 0.3
    })

    const contactHover = this.hovered?.userData.type === 'contact'
    if (contactHover || this.wasContactHover) {
      this.world.contactTower.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial && child.material.emissive) {
          if (child.parent === this.world.contactTower || child === this.world.contactTower) {
            child.material.emissiveIntensity = THREE.MathUtils.damp(
              child.material.emissiveIntensity,
              (contactHover ? 0.55 : 0.18) * this.lightsOn,
              4,
              dt
            )
          }
        }
      })
    }
    this.wasContactHover = Boolean(contactHover)
  }

  private pick() {
    if (this.pointer.x < -1.5) return
    this.pointerDirty = false
    this.raycaster.setFromCamera(this.pointer, this.camera)
    const hits = this.raycaster.intersectObjects(this.world.interactives, true)
    const hit = hits[0]?.object
    const id = hit?.userData?.id as string | undefined
    const type = hit?.userData?.type as string | undefined
    const cursor = (hit?.userData?.cursor as CursorKind | undefined) || 'explore'
    if (id !== this.hovered?.userData?.id) {
      this.hovered = hit ?? null
      this.handlers.onHover?.(id ?? null, id ? cursor : 'default')
    }
    void type
  }

  click() {
    const id = this.hovered?.userData?.id as string | undefined
    const type = this.hovered?.userData?.type as string | undefined
    if (id && type) this.handlers.onClick?.(id, type)
  }

  dispose() {
    this.disposed = true
    this.stop()
    this.scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.InstancedMesh || object instanceof THREE.Points) {
        object.geometry?.dispose()
        const materials = Array.isArray(object.material) ? object.material : [object.material]
        for (const material of materials) {
          material.dispose()
          Object.values(material).forEach((value) => {
            if (value instanceof THREE.Texture) value.dispose()
          })
        }
      }
    })
    this.renderer.dispose()
    this.renderer.forceContextLoss()
  }
}

export function lerpWaypoint(a: Waypoint, b: Waypoint, t: number): Waypoint {
  return {
    id: t < 0.5 ? a.id : b.id,
    position: [
      a.position[0] + (b.position[0] - a.position[0]) * t,
      a.position[1] + (b.position[1] - a.position[1]) * t,
      a.position[2] + (b.position[2] - a.position[2]) * t
    ],
    target: [
      a.target[0] + (b.target[0] - a.target[0]) * t,
      a.target[1] + (b.target[1] - a.target[1]) * t,
      a.target[2] + (b.target[2] - a.target[2]) * t
    ],
    fov: a.fov + (b.fov - a.fov) * t
  }
}
