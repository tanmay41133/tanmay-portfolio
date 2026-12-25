import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AtomicEmblem() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      1,
      0.1,
      100
    );
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.2));

    const goldLight = new THREE.PointLight(0xffb84d, 2.5, 12);
    goldLight.position.set(2, 2, 4);
    scene.add(goldLight);

    const blueLight = new THREE.PointLight(0x388bda, 2, 12);
    blueLight.position.set(-3, -2, 2);
    scene.add(blueLight);

    // Central emblem holder
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const coreGeometry = new THREE.SphereGeometry(1.05, 64, 64);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x102d4b,
      metalness: 0.65,
      roughness: 0.28,
      clearcoat: 1,
      clearcoatRoughness: 0.2,
      emissive: 0x102b48,
      emissiveIntensity: 0.5
    });

    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    coreGroup.add(core);

    // Load the actual gold TP logo
    const loader = new THREE.TextureLoader();

    loader.load(
      "/images/tanmay-logo.webp",
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;

        const logoMaterial = new THREE.SpriteMaterial({
          map: texture,
          transparent: true,
          depthWrite: false
        });

        const logo = new THREE.Sprite(logoMaterial);
        logo.scale.set(1.65, 1.65, 1);
        logo.position.set(0, 0, 1.08);
        coreGroup.add(logo);
      },
      undefined,
      (error) => {
        console.error("Could not load TP emblem:", error);
      }
    );

    // Soft central halo
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(1.22, 48, 48),
      new THREE.MeshBasicMaterial({
        color: 0x4e9ad2,
        transparent: true,
        opacity: 0.11,
        side: THREE.BackSide
      })
    );
    coreGroup.add(halo);

    // Orbital ring creator
    const orbitGroups = [];

    const ringSettings = [
      { radius: 1.65, tiltX: 0.45, tiltY: 0.25, speed: 0.32, color: 0xe2c27e },
      { radius: 1.95, tiltX: 1.15, tiltY: 0.6, speed: -0.23, color: 0x83b9d8 },
      { radius: 2.25, tiltX: 0.85, tiltY: -0.65, speed: 0.18, color: 0xd8a75d }
    ];

    ringSettings.forEach((settings, index) => {
      const group = new THREE.Group();

      group.rotation.set(settings.tiltX, settings.tiltY, 0);

      const ringGeometry = new THREE.TorusGeometry(
        settings.radius,
        0.012,
        12,
        160
      );

      const ringMaterial = new THREE.MeshBasicMaterial({
        color: settings.color,
        transparent: true,
        opacity: 0.78
      });

      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      group.add(ring);

      // Glowing electron
      const electron = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 24, 24),
        new THREE.MeshBasicMaterial({
          color: index === 1 ? 0x8bd9ff : 0xffa640
        })
      );

      electron.position.set(settings.radius, 0, 0);
      group.add(electron);

      // Electron glow
      const glow = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 20, 20),
        new THREE.MeshBasicMaterial({
          color: index === 1 ? 0x8bd9ff : 0xffa640,
          transparent: true,
          opacity: 0.13
        })
      );

      glow.position.copy(electron.position);
      group.add(glow);

      scene.add(group);

      orbitGroups.push({
        group,
        speed: settings.speed
      });
    });

    // Small floating energy particles
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = [];

    for (let i = 0; i < 100; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.5 + Math.random() * 0.9;

      particlePositions.push(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        (Math.random() - 0.5) * 0.8
      );
    }

    particleGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(particlePositions, 3)
    );

    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0xe7c98d,
        size: 0.025,
        transparent: true,
        opacity: 0.65
      })
    );

    scene.add(particles);

    // Subtle mouse movement
    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const onPointerMove = (event) => {
      const rect = container.getBoundingClientRect();

      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 0.5;
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 0.5;
    };

    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    // Responsive sizing
    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });

    resizeObserver.observe(container);

    // Animation loop
    const clock = new THREE.Clock();
    let frameId;
    let animationActive = true;

    const animate = () => {
      if (!animationActive) return;

      frameId = requestAnimationFrame(animate);

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      orbitGroups.forEach(({ group, speed }) => {
        group.rotation.z += speed * delta;
      });

      coreGroup.rotation.y = Math.sin(elapsed * 0.35) * 0.09;
      coreGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.05;

      target.x += (pointer.x - target.x) * 0.035;
      target.y += (pointer.y - target.y) * 0.035;

      camera.position.x = target.x;
      camera.position.y = -target.y;
      camera.lookAt(0, 0, 0);

      particles.rotation.z = elapsed * 0.025;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      animationActive = false;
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

          materials.forEach((material) => {
            if (material.map) material.map.dispose();
            material.dispose();
          });
        }
      });

      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="atomic-three" ref={mountRef} />;
}
