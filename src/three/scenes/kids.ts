import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { PALETTE, type SceneFactory } from '../core'

const clay = (color: number) =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.35 })

/**
 * KIDS — formas lúdicas nas cores da unidade, que flutuam e se afastam do
 * cursor/toque como peças de brincar. Mesmo acabamento e luz das outras cenas.
 */
const kids: SceneFactory = ({ scene, camera }) => {
  const key = new THREE.DirectionalLight(0xffffff, 3)
  key.position.set(-3, 6, 6)
  const warm = new THREE.PointLight(PALETTE.amber, 40, 30, 2)
  warm.position.set(5, 2, 3)
  const cool = new THREE.PointLight(PALETTE.blue, 60, 30, 2)
  cool.position.set(-5, -3, 2)
  scene.add(key, warm, cool, new THREE.AmbientLight(0x243a70, 0.9))

  const group = new THREE.Group()
  scene.add(group)

  const specs: { geometry: THREE.BufferGeometry; color: number; home: [number, number, number]; spin: number }[] = [
    { geometry: new THREE.SphereGeometry(0.82, 48, 48), color: PALETTE.coral, home: [-1.5, 0.9, 0], spin: 0.2 },
    { geometry: new THREE.TorusGeometry(0.72, 0.3, 32, 80), color: PALETTE.blue, home: [1.45, 1.05, -0.3], spin: 0.5 },
    { geometry: new THREE.ConeGeometry(0.72, 1.3, 48), color: PALETTE.amber, home: [1.2, -1.15, 0.4], spin: 0.35 },
    { geometry: new RoundedBoxGeometry(1.15, 1.15, 1.15, 5, 0.2), color: PALETTE.mint, home: [-1.15, -1.1, 0.2], spin: 0.3 },
    { geometry: new THREE.CapsuleGeometry(0.3, 0.9, 12, 32), color: PALETTE.ice, home: [0.05, 0.1, 1.1], spin: 0.6 },
    { geometry: new THREE.SphereGeometry(0.26, 32, 32), color: PALETTE.amber, home: [-2.05, -0.15, 0.8], spin: 0.4 },
    { geometry: new THREE.SphereGeometry(0.2, 32, 32), color: PALETTE.mint, home: [2.1, -0.2, 0.6], spin: 0.4 },
    { geometry: new RoundedBoxGeometry(0.42, 0.42, 0.42, 4, 0.08), color: PALETTE.coral, home: [0.2, 2.0, -0.2], spin: 0.7 },
    { geometry: new RoundedBoxGeometry(0.36, 0.36, 0.36, 4, 0.07), color: PALETTE.blue, home: [-0.3, -2.1, 0.1], spin: 0.7 },
  ]

  const toys = specs.map((spec, index) => {
    const mesh = new THREE.Mesh(spec.geometry, clay(spec.color))
    mesh.position.set(...spec.home)
    group.add(mesh)
    return {
      mesh,
      home: new THREE.Vector3(...spec.home),
      offset: new THREE.Vector3(),
      velocity: new THREE.Vector3(),
      spin: spec.spin,
      phase: index * 1.37,
    }
  })

  const cursor = new THREE.Vector3()
  const push = new THREE.Vector3()
  let scale = 1

  return {
    resize(aspect) {
      scale = aspect < 1.1 ? THREE.MathUtils.clamp(aspect * 0.98, 0.55, 0.9) : 1
      group.scale.setScalar(scale)
    },
    update({ time, delta, pointer }) {
      // Cursor projetado no plano z=0 da cena, em coordenadas do grupo.
      const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z
      cursor.set(pointer.x * halfH * camera.aspect, pointer.y * halfH, 0).divideScalar(scale)
      const dt = Math.min(delta, 0.033)

      for (const toy of toys) {
        const bob = Math.sin(time * 0.9 + toy.phase) * 0.14
        push.copy(toy.home).add(toy.offset).sub(cursor)
        push.z = 0
        const distance = push.length()
        const reach = 1.7
        if (distance < reach && distance > 0.001) {
          toy.velocity.addScaledVector(push.normalize(), (1 - distance / reach) * 9 * dt)
        }
        // Mola de volta à posição de origem, com amortecimento.
        toy.velocity.addScaledVector(toy.offset, -6 * dt)
        toy.velocity.multiplyScalar(Math.exp(-3.2 * dt))
        toy.offset.addScaledVector(toy.velocity, dt)

        toy.mesh.position.copy(toy.home).add(toy.offset)
        toy.mesh.position.y += bob
        toy.mesh.rotation.x = time * toy.spin + toy.phase
        toy.mesh.rotation.y = time * toy.spin * 0.7 + toy.offset.x * 1.5
      }
      group.rotation.set(-pointer.y * 0.12, pointer.x * 0.2 + Math.sin(time * 0.2) * 0.08, 0)
    },
  }
}

export default kids
