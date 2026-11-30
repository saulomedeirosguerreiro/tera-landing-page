import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { addCinematicLights, glass, matte, metal, PALETTE, type SceneFactory } from '../core'

/** Campo suave de senos em camadas: dá o relevo orgânico da escultura. */
function field(p: THREE.Vector3, seed: number) {
  return (
    Math.sin(p.x * 1.35 + seed + 1.6 * Math.sin(p.y * 1.1 + seed)) * 0.5 +
    Math.sin(p.y * 1.9 - seed + 1.3 * Math.sin(p.z * 1.45)) * 0.32 +
    Math.sin(p.z * 2.4 + p.x * 0.9 + seed * 2) * 0.18
  )
}

/** Esfera deformada ao longo da normal; devolve posições e normais suaves. */
function sculpt(base: THREE.BufferGeometry, seed: number, amount: number) {
  const geometry = base.clone()
  const position = geometry.attributes.position as THREE.BufferAttribute
  const v = new THREE.Vector3()
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i)
    const n = v.clone().normalize()
    v.addScaledVector(n, field(v, seed) * amount)
    position.setXYZ(i, v.x, v.y, v.z)
  }
  geometry.computeVertexNormals()
  return geometry
}

/**
 * Hero — escultura abstrata: um corpo metálico orgânico que se transforma
 * continuamente (morph entre duas formas), envolto por uma fita menta e
 * acompanhado por uma esfera de vidro e um satélite fosco.
 */
const hero: SceneFactory = ({ scene, quality }) => {
  addCinematicLights(scene)

  const group = new THREE.Group()
  scene.add(group)

  const segments = quality === 'high' ? 160 : 88
  let sphere: THREE.BufferGeometry = new THREE.SphereGeometry(1.7, segments, segments)
  sphere.deleteAttribute('uv')
  sphere.deleteAttribute('normal')
  sphere = mergeVertices(sphere)

  const shapeA = sculpt(sphere, 0.4, 0.34)
  const shapeB = sculpt(sphere, 2.9, 0.42)
  shapeA.morphAttributes.position = [shapeB.attributes.position]
  shapeA.morphAttributes.normal = [shapeB.attributes.normal]
  sphere.dispose()

  const body = new THREE.Mesh(shapeA, metal(0x16306e, 0.16))
  body.morphTargetInfluences = [0]
  group.add(body)

  const ribbon = new THREE.Mesh(
    new THREE.TorusKnotGeometry(2.45, 0.035, quality === 'high' ? 420 : 220, 10, 2, 3),
    new THREE.MeshStandardMaterial({
      color: PALETTE.mint,
      emissive: PALETTE.mint,
      emissiveIntensity: 0.55,
      metalness: 0.6,
      roughness: 0.3,
    }),
  )
  ribbon.rotation.x = Math.PI / 2.4
  group.add(ribbon)

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.62, 64, 64), glass(quality, 0xbff5e6))
  group.add(orb)

  const moon = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 32), matte(PALETTE.ice, 0.9))
  group.add(moon)

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(3.2, 0.008, 8, 200),
    new THREE.MeshBasicMaterial({ color: PALETTE.ice, transparent: true, opacity: 0.22 }),
  )
  halo.rotation.x = Math.PI / 2.15
  group.add(halo)

  const rest = new THREE.Vector3()
  let scale = 1

  return {
    resize(aspect) {
      // Desktop: escultura à direita do texto. Retrato: centralizada acima do texto.
      if (aspect > 1.15) {
        rest.set(Math.min(2.5, aspect * 1.4), 0.15, 0)
        scale = 0.9
      } else {
        rest.set(0, 1.7, 0)
        scale = THREE.MathUtils.clamp(aspect * 1.05, 0.44, 0.78)
      }
    },
    update({ time, pointer, scroll }) {
      // No Hero o canvas começa visível: scroll ≈ 0.5 no topo da página.
      const leave = THREE.MathUtils.clamp((scroll - 0.5) * 2, 0, 1)
      group.position.set(rest.x + pointer.x * 0.18, rest.y + pointer.y * 0.12 + leave * 1.4, rest.z)
      group.scale.setScalar(scale * (1 - leave * 0.18))
      group.rotation.y = time * 0.12 + pointer.x * 0.45
      group.rotation.x = Math.sin(time * 0.2) * 0.12 - pointer.y * 0.3

      body.morphTargetInfluences![0] = 0.5 + 0.5 * Math.sin(time * 0.45)
      body.rotation.z = time * 0.07

      ribbon.rotation.z = -time * 0.16
      ribbon.rotation.y = Math.sin(time * 0.25) * 0.3

      const a = time * 0.42
      orb.position.set(Math.cos(a) * 2.5, Math.sin(a * 1.3) * 0.9, Math.sin(a) * 2.5)
      moon.position.set(Math.cos(-a * 1.7 + 2) * 3.2, Math.cos(a * 0.9) * 1.3, Math.sin(-a * 1.7 + 2) * 3.2)
      halo.rotation.z = time * 0.05
    },
  }
}

export default hero
