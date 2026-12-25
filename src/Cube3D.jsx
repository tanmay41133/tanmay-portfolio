
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function Cube3D() {

  // Reference to the HTML container
  const mountRef = useRef(null)

  useEffect(() => {

    // 1. Create 3D scene
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x202020)

    // 2. Create camera
    const camera = new THREE.PerspectiveCamera(
      75,
      600 / 400,
      0.1,
      1000
    )

    camera.position.z = 5

    // 3. Create cube geometry
    const geometry = new THREE.BoxGeometry(2, 2, 2)

    // 4. Create cube material
    const material = new THREE.MeshBasicMaterial({
      color: 0x00aaff
    })

    // 5. Combine geometry and material
    const cube = new THREE.Mesh(geometry, material)

    // Add cube to scene
    scene.add(cube)

    // 6. Create renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true
    })

    renderer.setSize(600, 400)

    // Add canvas to React container
    mountRef.current.appendChild(renderer.domElement)

    // 7. Animation
    let animationId

    function animate() {

      animationId = requestAnimationFrame(animate)

      // Rotate cube
      cube.rotation.x += 0.01
      cube.rotation.y += 0.01

      // Render scene
      renderer.render(scene, camera)
    }

    // Start animation
    animate()

    // 8. Cleanup
    return () => {
      cancelAnimationFrame(animationId)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }

  }, [])

  return (
    <div ref={mountRef}></div>
  )
}

export default Cube3D

