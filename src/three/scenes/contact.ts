import * as THREE from 'three'
import { addCinematicLights, glass, matte, metal, PALETTE, type SceneFactory } from '../core'

/**
 * Contato — anéis concêntricos em metal, vidro e acabamento fosco girando
 * em eixos diferentes ao redor de um núcleo menta: ideias em órbita.
 */
const contact: SceneFactory = ({ scene, quality }) => {
  addCinematicLights(scene)

  const group = new THREE.Group()
  scene.add(group)

  const seg = quality === 'high' ? 220 : 120
  const rings = [
    new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.05, 24, seg), metal(0x1b3270, 0.18)),
    new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.11, 32, seg), glass(quality, 0x9ff0d8)),
    new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.04, 24, seg), matte(PALETTE.ice, 0.8)),
  ]
  group.add(...rings)

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.42, 4),
    new THREE.MeshStandardMaterial({
      color: PALETTE.mint,
      emissive: PALETTE.mint,
      emissiveIntensity: 0.8,
      roughness: 0.3,
      metalness: 0.3,
    }),
  )
  group.add(core, new THREE.PointLight(PALETTE.mint, 10, 8, 2))

  return {
    resize(aspect) {
      group.scale.setScalar(aspect < 1 ? THREE.MathUtils.clamp(aspect * 1.1, 0.55, 0.85) : 1)
    },
    update({ time, pointer }) {
      rings[0].rotation.set(time * 0.22, time * 0.14, 0)
      rings[1].rotation.set(Math.PI / 2 + time * 0.16, 0, time * 0.2)
      rings[2].rotation.set(time * 0.3, Math.PI / 3, -time * 0.24)
      core.scale.setScalar(1 + Math.sin(time * 1.2) * 0.06)
      group.rotation.set(-pointer.y * 0.35, pointer.x * 0.5, 0)
    },
  }
}

export default contact
