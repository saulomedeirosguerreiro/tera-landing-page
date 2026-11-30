import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { addCinematicLights, metal, PALETTE, type SceneFactory } from '../core'

/**
 * LAB — estrutura técnica: um cubo de 27 blocos metálicos que se expande em
 * camadas e se recompõe (engenharia, fabricação digital), dentro de uma
 * armação em linhas. O núcleo menta remete ao bloco do símbolo TERA.
 */
const lab: SceneFactory = ({ scene }) => {
  addCinematicLights(scene, PALETTE.mint)

  const group = new THREE.Group()
  scene.add(group)

  const SIZE = 0.6
  const blocks = new THREE.InstancedMesh(new RoundedBoxGeometry(SIZE, SIZE, SIZE, 3, 0.045), metal(0x1a2f63, 0.24), 26)
  group.add(blocks)

  const core = new THREE.Mesh(
    new RoundedBoxGeometry(SIZE, SIZE, SIZE, 3, 0.045),
    new THREE.MeshStandardMaterial({
      color: PALETTE.mint,
      emissive: PALETTE.mint,
      emissiveIntensity: 0.9,
      roughness: 0.35,
      metalness: 0.2,
    }),
  )
  group.add(core)
  const glow = new THREE.PointLight(PALETTE.mint, 14, 6, 2)
  group.add(glow)

  const frame = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(3.4, 3.4, 3.4)),
    new THREE.LineBasicMaterial({ color: PALETTE.mint, transparent: true, opacity: 0.35 }),
  )
  group.add(frame)

  const outer = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.OctahedronGeometry(3.3, 0)),
    new THREE.LineBasicMaterial({ color: PALETTE.ice, transparent: true, opacity: 0.14 }),
  )
  scene.add(outer)

  const cells: THREE.Vector3[] = []
  for (let x = -1; x <= 1; x++)
    for (let y = -1; y <= 1; y++)
      for (let z = -1; z <= 1; z++) if (x || y || z) cells.push(new THREE.Vector3(x, y, z))

  const dummy = new THREE.Object3D()
  const axisY = new THREE.Vector3(0, 1, 0)
  let scale = 1

  return {
    resize(aspect) {
      scale = aspect < 1 ? THREE.MathUtils.clamp(aspect * 1.2, 0.6, 0.9) : 1
      group.scale.setScalar(scale)
      outer.scale.setScalar(scale)
    },
    update({ time, pointer }) {
      const breathe = 0.5 + 0.5 * Math.sin(time * 0.7)
      const spacing = SIZE + 0.05 + breathe * 0.42

      cells.forEach((cell, index) => {
        // Cada camada horizontal gira com defasagem, como uma peça sendo construída.
        const twist = Math.sin(time * 0.5 + cell.y * 1.2) * 0.5 * breathe
        dummy.position.copy(cell).multiplyScalar(spacing).applyAxisAngle(axisY, twist)
        dummy.rotation.set(0, twist, 0)
        dummy.scale.setScalar(1 - breathe * 0.08)
        dummy.updateMatrix()
        blocks.setMatrixAt(index, dummy.matrix)
      })
      blocks.instanceMatrix.needsUpdate = true

      core.rotation.set(time * 0.6, time * 0.4, 0)
      core.scale.setScalar(0.85 + breathe * 0.35)
      glow.intensity = 8 + breathe * 16

      frame.scale.setScalar(0.72 + breathe * 0.3)
      group.rotation.set(0.42 - pointer.y * 0.35, time * 0.18 + pointer.x * 0.6, 0)
      outer.rotation.set(time * 0.05, -time * 0.08, time * 0.03)
    },
  }
}

export default lab
