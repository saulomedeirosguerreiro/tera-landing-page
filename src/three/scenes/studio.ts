import * as THREE from 'three'
import { glass, matte, metal, PALETTE, type SceneFactory } from '../core'

/**
 * STUDIO — composição minimalista de design de produto: um objeto torneado em
 * branco gelo sobre um pedestal fosco, com um arco metálico e um ponto menta.
 * Luz de estúdio única, como em uma fotografia editorial.
 */
const studio: SceneFactory = ({ scene, quality }) => {
  const spot = new THREE.SpotLight(0xffffff, 260, 30, Math.PI / 6, 0.75, 2)
  spot.position.set(-2.5, 7, 4)
  spot.target.position.set(0, -0.4, 0)
  const rim = new THREE.PointLight(PALETTE.mint, 26, 20, 2)
  rim.position.set(4, 0.5, -3)
  const fill = new THREE.PointLight(PALETTE.blue, 22, 20, 2)
  fill.position.set(-5, -1, 1)
  scene.add(spot, spot.target, rim, fill, new THREE.AmbientLight(0x16244a, 0.6))

  const group = new THREE.Group()
  scene.add(group)

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.42, 96), matte(0x0f1c3f, 0.92))
  pedestal.position.y = -1.75
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.25, 0.16, 96), matte(0x0b1530, 0.95))
  plinth.position.y = -2.04
  group.add(pedestal, plinth)

  // Perfil torneado: base estreita, ombro largo, gargalo fino.
  const profile = [
    [0.0, 0.0],
    [0.46, 0.0],
    [0.5, 0.06],
    [0.56, 0.5],
    [0.86, 1.25],
    [0.92, 1.7],
    [0.72, 2.15],
    [0.34, 2.45],
    [0.28, 2.75],
    [0.36, 2.92],
    [0.0, 2.92],
  ].map(([x, y]) => new THREE.Vector2(x, y))
  const curve = new THREE.SplineCurve(profile)
  const turntable = new THREE.Group()
  turntable.position.y = -1.54
  group.add(turntable)

  const object = new THREE.Mesh(
    new THREE.LatheGeometry(curve.getPoints(quality === 'high' ? 90 : 50), quality === 'high' ? 128 : 72),
    new THREE.MeshPhysicalMaterial({
      color: PALETTE.ice,
      roughness: 0.34,
      metalness: 0,
      clearcoat: 0.7,
      clearcoatRoughness: 0.3,
      sheen: 0.4,
      side: THREE.DoubleSide,
    }),
  )
  turntable.add(object)

  const companion = new THREE.Mesh(new THREE.SphereGeometry(0.34, 48, 48), glass(quality, 0xcfeee6))
  companion.position.set(1.15, 0.34, 0.35)
  turntable.add(companion)

  const dot = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 24, 24),
    new THREE.MeshStandardMaterial({ color: PALETTE.mint, emissive: PALETTE.mint, emissiveIntensity: 1.1 }),
  )
  dot.position.set(-1.2, 0.09, 0.5)
  turntable.add(dot)

  const arc = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.014, 12, 200, Math.PI * 1.25), metal(0xc9d4ea, 0.18))
  arc.position.y = -0.1
  arc.rotation.z = Math.PI * 0.38
  group.add(arc)

  return {
    resize(aspect) {
      group.scale.setScalar(aspect < 1 ? THREE.MathUtils.clamp(aspect * 1.2, 0.62, 0.9) : 1)
    },
    update({ time, pointer }) {
      turntable.rotation.y = time * 0.22
      arc.rotation.y = Math.sin(time * 0.3) * 0.5 + pointer.x * 0.4
      group.rotation.set(0.16 - pointer.y * 0.14, pointer.x * 0.3, 0)
      group.position.y = 0.25 + Math.sin(time * 0.5) * 0.04
    },
  }
}

export default studio
