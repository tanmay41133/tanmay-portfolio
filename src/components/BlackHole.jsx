import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function BlackHole() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    // Central event horizon
    const blackHole = new THREE.Mesh(
      new THREE.SphereGeometry(0.79, 96, 96),
      new THREE.MeshBasicMaterial({ color: 0x000000 })
    );

    scene.add(blackHole);

    // Build a glowing accretion disk with vertex colours
    function createAccretionDisk() {
      const inner = 0.79;
      const outer = 2.15;
      const radialSegments = 90;
      const angularSegments = 240;

      const positions = [];
      const colors = [];
      const indices = [];

      const colorInner = new THREE.Color(0xffffff);
      const colorGold = new THREE.Color(0xffc16a);
      const colorOrange = new THREE.Color(0xff6a18);
      const colorOuter = new THREE.Color(0x7b2c12);

      for (let r = 0; r <= radialSegments; r++) {
        const radius = inner + (r / radialSegments) * (outer - inner);

        for (let a = 0; a <= angularSegments; a++) {
          const angle = (a / angularSegments) * Math.PI * 2;

          const turbulence =
            Math.sin(angle * 13 + radius * 8) * 0.018 +
            Math.sin(angle * 29 - radius * 12) * 0.012;

          const x = Math.cos(angle) * (radius + turbulence);
          const y = Math.sin(angle) * (radius + turbulence);

          positions.push(x, y, turbulence * 0.7);

          const t = (radius - inner) / (outer - inner);
          const color = new THREE.Color();

          if (t < 0.22) {
            color.copy(colorInner).lerp(colorGold, t / 0.22);
          } else if (t < 0.62) {
            color.copy(colorGold).lerp(colorOrange, (t - 0.22) / 0.4);
          } else {
            color.copy(colorOrange).lerp(colorOuter, (t - 0.62) / 0.38);
          }

          const streak = 0.78 + 0.22 * Math.sin(angle * 17 + radius * 20);
          color.multiplyScalar(streak);

          colors.push(color.r, color.g, color.b);
        }
      }

      for (let r = 0; r < radialSegments; r++) {
        for (let a = 0; a < angularSegments; a++) {
          const current = r * (angularSegments + 1) + a;
          const next = current + angularSegments + 1;

          indices.push(current, next, current + 1);
          indices.push(next, next + 1, current + 1);
        }
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
      );
      geometry.setAttribute(
        "color",
        new THREE.Float32BufferAttribute(colors, 3)
      );
      geometry.setIndex(indices);
      geometry.computeVertexNormals();

      const material = new THREE.MeshBasicMaterial({
        vertexColors: true,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.96,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      return new THREE.Mesh(geometry, material);
    }

    const diskGroup = new THREE.Group();
    const disk = createAccretionDisk();

    diskGroup.add(disk);
    diskGroup.rotation.x = 1.12;
    diskGroup.rotation.z = -0.12;

    scene.add(diskGroup);

    // Bright inner photon ring
    const photonRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.91, 0.035, 12, 180),
      new THREE.MeshBasicMaterial({
        color: 0xffd59b,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending
      })
    );

    photonRing.rotation.x = 1.12;
    scene.add(photonRing);

    // Additional soft glowing orbital layers
    const glowGroup = new THREE.Group();

    [1.02, 1.12, 1.32].forEach((radius, index) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.012, 8, 160),
        new THREE.MeshBasicMaterial({
          color: index === 0 ? 0xffd29a : 0xff762d,
          transparent: true,
          opacity: 0.2 - index * 0.035,
          blending: THREE.AdditiveBlending
        })
      );

      ring.rotation.x = 1.12;
      glowGroup.add(ring);
    });

    scene.add(glowGroup);

    // Tiny glowing particles around the black hole
    const particleCount = 1100;
    const particlePositions = [];
    const particleColors = [];

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.1 + Math.random() * 2.1;

      particlePositions.push(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        (Math.random() - 0.5) * 0.2
      );

      const color = new THREE.Color(
        Math.random() > 0.5 ? 0xffa14d : 0xffd8a3
      );

      particleColors.push(color.r, color.g, color.b);
    }

    const particleGeometry = new THREE.BufferGeometry();

    particleGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(particlePositions, 3)
    );

    particleGeometry.setAttribute(
      "color",
      new THREE.Float32BufferAttribute(particleColors, 3)
    );

    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        size: 0.018,
        vertexColors: true,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );

    particles.rotation.x = 1.12;
    scene.add(particles);

    // Mouse interaction
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const onPointerMove = (event) => {
      const rect = container.getBoundingClientRect();

      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 0.55;
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 0.4;
    };

    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    // Responsive canvas
    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });

    resizeObserver.observe(container);

    // Animation
    const clock = new THREE.Clock();
    let frameId;
    let active = true;

    const animate = () => {
      if (!active) return;

      frameId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();

      // Accretion disk rotation
      diskGroup.rotation.z += 0.0018;
      particles.rotation.z += 0.0009;

      // Subtle changing glow
      photonRing.material.opacity =
        0.7 + Math.sin(elapsed * 1.5) * 0.12;

      // Smooth mouse parallax
      target.x += (pointer.x - target.x) * 0.035;
      target.y += (pointer.y - target.y) * 0.035;

      camera.position.x = target.x;
      camera.position.y = -target.y;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      active = false;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();

      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);

      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();

        if (object.material) {
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => material.dispose());
        }
      });

      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="blackhole-three" ref={mountRef} />;
}
