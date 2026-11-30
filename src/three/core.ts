import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

export const PALETTE = {
  ink: 0x0a1633,
  abyss: 0x050b1c,
  deep: 0x0e1d42,
  mint: 0x2ee6b0,
  ice: 0xf4f6fa,
  blue: 0x2f6bff,
  amber: 0xffb020,
  coral: 0xff5a5f,
} as const

export interface SceneContext {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
  /** `low` em celulares e máquinas modestas: menos geometria, sem transmissão. */
  quality: 'high' | 'low'
}

export interface Frame {
  /** Segundos desde o início. */
  time: number
  delta: number
  /** Cursor/toque suavizado, de -1 a 1 em cada eixo (0,0 = centro do canvas). */
  pointer: { x: number; y: number }
  /** Progresso do canvas pela janela: 0 ao entrar por baixo, 1 ao sair por cima. */
  scroll: number
}

export interface SceneInstance {
  update: (frame: Frame) => void
  /** Chamado no início e a cada redimensionamento (aspect = largura / altura). */
  resize?: (aspect: number) => void
}

export type SceneFactory = (ctx: SceneContext) => SceneInstance

export function detectQuality(): 'high' | 'low' {
  const nav = navigator as Navigator & { deviceMemory?: number }
  const small = window.matchMedia('(max-width: 767px)').matches
  const weak = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4
  return small || weak ? 'low' : 'high'
}

/** Material de vidro: transmissão real em `high`, transparência simples em `low`. */
export function glass(quality: 'high' | 'low', color: number, extra: THREE.MeshPhysicalMaterialParameters = {}) {
  return quality === 'high'
    ? new THREE.MeshPhysicalMaterial({
        color,
        transmission: 1,
        thickness: 1.2,
        ior: 1.45,
        roughness: 0.06,
        metalness: 0,
        attenuationColor: new THREE.Color(color),
        attenuationDistance: 2.5,
        ...extra,
      })
    : new THREE.MeshPhysicalMaterial({
        color,
        transparent: true,
        opacity: 0.38,
        roughness: 0.08,
        metalness: 0.2,
        clearcoat: 1,
        ...extra,
      })
}

export const metal = (color: number, roughness = 0.2) =>
  new THREE.MeshPhysicalMaterial({ color, metalness: 1, roughness, clearcoat: 0.6, clearcoatRoughness: 0.25 })

export const matte = (color: number, roughness = 0.85) =>
  new THREE.MeshStandardMaterial({ color, metalness: 0, roughness })

/** Iluminação cinematográfica compartilhada: luz principal, contraluz menta e preenchimento azul. */
export function addCinematicLights(scene: THREE.Scene, accent: number = PALETTE.mint) {
  const key = new THREE.DirectionalLight(0xffffff, 2.6)
  key.position.set(-4, 6, 5)
  const rim = new THREE.PointLight(accent, 90, 30, 2)
  rim.position.set(5, 1.5, -4)
  const fill = new THREE.PointLight(PALETTE.blue, 50, 30, 2)
  fill.position.set(-6, -3, 2)
  scene.add(key, rim, fill, new THREE.AmbientLight(0x1a2a55, 0.5))
  return { key, rim, fill }
}

/**
 * Monta uma cena em `container` e devolve a função de limpeza.
 * - renderiza só enquanto o canvas está visível e a aba ativa;
 * - limita a resolução (DPR) conforme a qualidade;
 * - com `reducedMotion`, desenha quadros estáticos (sem loop contínuo).
 */
export function mountScene(
  container: HTMLElement,
  factory: SceneFactory,
  options: { reducedMotion: boolean; onReady?: () => void },
): () => void {
  const quality = detectQuality()
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, quality === 'high' ? 2 : 1.5))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.setClearColor(0x000000, 0)

  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden', 'true')
  Object.assign(canvas.style, { width: '100%', height: '100%', display: 'block', touchAction: 'pan-y' })
  container.appendChild(canvas)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const envTarget = pmrem.fromScene(room, 0.04)
  scene.environment = envTarget.texture
  scene.environmentIntensity = 0.55
  room.dispose()
  pmrem.dispose()

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
  camera.position.set(0, 0, 10)

  const instance = factory({ scene, camera, renderer, quality })

  const target = { x: 0, y: 0 }
  const pointer = { x: 0, y: 0 }
  let rect = container.getBoundingClientRect()

  const resize = () => {
    rect = container.getBoundingClientRect()
    const width = Math.max(1, Math.round(rect.width))
    const height = Math.max(1, Math.round(rect.height))
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    instance.resize?.(camera.aspect)
    if (options.reducedMotion) renderOnce()
  }

  const onPointer = (event: PointerEvent) => {
    rect = container.getBoundingClientRect()
    target.x = THREE.MathUtils.clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1)
    target.y = THREE.MathUtils.clamp(-(((event.clientY - rect.top) / rect.height) * 2 - 1), -1, 1)
  }

  const scrollProgress = () => {
    const bounds = container.getBoundingClientRect()
    return THREE.MathUtils.clamp((window.innerHeight - bounds.top) / (window.innerHeight + bounds.height), 0, 1)
  }

  let last = performance.now()
  let elapsed = 0
  const step = (delta: number) => {
    elapsed += delta
    const ease = 1 - Math.exp(-delta * 4)
    pointer.x += (target.x - pointer.x) * ease
    pointer.y += (target.y - pointer.y) * ease
    instance.update({ time: elapsed, delta, pointer, scroll: scrollProgress() })
    renderer.render(scene, camera)
  }
  function renderOnce() {
    // Avança para um instante fixo: a composição fica estável e bem enquadrada.
    elapsed = 2
    step(0)
  }

  let visible = false
  let running = false
  let ready = false
  const loop = () => {
    const now = performance.now()
    const delta = Math.min((now - last) / 1000, 0.05)
    last = now
    step(delta)
    if (!ready) {
      ready = true
      options.onReady?.()
    }
  }
  const sync = () => {
    const shouldRun = visible && !document.hidden && !options.reducedMotion
    if (shouldRun === running) return
    running = shouldRun
    if (running) {
      last = performance.now()
      renderer.setAnimationLoop(loop)
    } else {
      renderer.setAnimationLoop(null)
    }
  }

  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting
      sync()
    },
    { rootMargin: '120px' },
  )
  io.observe(container)
  const ro = new ResizeObserver(resize)
  ro.observe(container)
  resize()

  document.addEventListener('visibilitychange', sync)
  if (!options.reducedMotion) window.addEventListener('pointermove', onPointer, { passive: true })
  if (options.reducedMotion) {
    renderOnce()
    options.onReady?.()
  }

  const onLost = (event: Event) => {
    event.preventDefault()
    renderer.setAnimationLoop(null)
    running = false
  }
  const onRestored = () => sync()
  canvas.addEventListener('webglcontextlost', onLost)
  canvas.addEventListener('webglcontextrestored', onRestored)

  return () => {
    io.disconnect()
    ro.disconnect()
    document.removeEventListener('visibilitychange', sync)
    window.removeEventListener('pointermove', onPointer)
    canvas.removeEventListener('webglcontextlost', onLost)
    canvas.removeEventListener('webglcontextrestored', onRestored)
    renderer.setAnimationLoop(null)
    scene.traverse((object) => {
      const mesh = object as THREE.Mesh
      mesh.geometry?.dispose()
      const material = mesh.material
      if (Array.isArray(material)) material.forEach((item) => item.dispose())
      else material?.dispose()
    })
    envTarget.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    canvas.remove()
  }
}
