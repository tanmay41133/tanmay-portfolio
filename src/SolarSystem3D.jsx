import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const planets = [
  { name:"MERCURY", title:"Introduction", description:"Welcome to my personal universe.", section:"intro", radius:2.15, size:.12, speed:.75, color:0xb9b6ad, phase:0.2 },
  { name:"VENUS", title:"About Me", description:"Discover the person behind the ideas.", section:"about", radius:2.9, size:.19, speed:.55, color:0xd9a36a, phase:1.1 },
  { name:"EARTH", title:"Projects", description:"Explore my experiments and creations.", section:"projects", radius:3.7, size:.23, speed:.43, color:0x398de2, phase:2.1 },
  { name:"MARS", title:"Experience", description:"My professional journey and learning.", section:"experience", radius:4.5, size:.17, speed:.36, color:0xd66a43, phase:3.1 },
  { name:"JUPITER", title:"Education", description:"My academic journey and achievements.", section:"education", radius:5.45, size:.43, speed:.27, color:0xc89c73, phase:4.0 },
  { name:"SATURN", title:"Technical Skills", description:"The technologies in my toolkit.", section:"skills", radius:6.55, size:.34, speed:.21, color:0xe3c47e, phase:5.0 },
  { name:"URANUS", title:"Achievements", description:"Milestones and accomplishments.", section:"achievements", radius:7.55, size:.29, speed:.17, color:0x75cdd2, phase:5.7 },
  { name:"NEPTUNE", title:"Interests", description:"Things that keep my curiosity alive.", section:"interests", radius:8.5, size:.28, speed:.14, color:0x466fe3, phase:2.7 },
  { name:"PLUTO", title:"Contact", description:"Let's connect and create something.", section:"contact", radius:9.25, size:.10, speed:.11, color:0xb6a9a1, phase:4.7 }
];

export default function SolarSystem3D() {
  const containerRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({x:50,y:50});

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth;
    let height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x071326);

    const camera = new THREE.PerspectiveCamera(
      45, width / height, 0.1, 100
    );
    camera.position.set(0, 0, 22);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambient);

    const sunLight = new THREE.PointLight(0xffd69a, 3.2, 35);
    scene.add(sunLight);

    // Central sun
    const sunGroup = new THREE.Group();
    scene.add(sunGroup);

    const sunGeometry = new THREE.SphereGeometry(.83, 64, 64);
    const sunMaterial = new THREE.MeshStandardMaterial({
      color: 0x193d61,
      emissive: 0x173c64,
      emissiveIntensity: 1.1,
      roughness: .35,
      metalness: .25
    });
    const sun = new THREE.Mesh(sunGeometry, sunMaterial);
    sunGroup.add(sun);

    // Gold TP emblem texture
    const textureLoader = new THREE.TextureLoader();
    const logoTexture = textureLoader.load("/images/tanmay-logo.webp");
    logoTexture.colorSpace = THREE.SRGBColorSpace;

    const logoMaterial = new THREE.SpriteMaterial({
      map: logoTexture,
      transparent: true,
      depthWrite: false
    });
    const logo = new THREE.Sprite(logoMaterial);
    logo.scale.set(1.22, 1.22, 1);
    logo.position.z = .9;
    sunGroup.add(logo);

    // Soft atmospheric halo
    const haloGeometry = new THREE.SphereGeometry(1.05, 48, 48);
    const haloMaterial = new THREE.MeshBasicMaterial({
      color: 0x4b9cdb,
      transparent: true,
      opacity: .09,
      side: THREE.BackSide
    });
    const halo = new THREE.Mesh(haloGeometry, haloMaterial);
    sunGroup.add(halo);

    // Background stars
    const starPositions = [];
    for (let i = 0; i < 1600; i++) {
      starPositions.push(
        (Math.random() - .5) * 45,
        (Math.random() - .5) * 30,
        -2 - Math.random() * 12
      );
    }

    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(starPositions, 3)
    );

    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({
        color: 0xb4d5ef,
        size: .025,
        transparent: true,
        opacity: .7
      })
    );
    scene.add(stars);

    // Planet and orbital construction
    const planetObjects = [];

    planets.forEach((data, index) => {
      // Fixed orbital ellipse
      const points = [];
      const segments = 240;

      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(
          Math.cos(angle) * data.radius,
          Math.sin(angle) * data.radius * .69,
          0
        ));
      }

      const orbitGeometry = new THREE.BufferGeometry().setFromPoints(points);
      const orbitMaterial = new THREE.LineBasicMaterial({
        color: index % 3 === 0 ? 0xd6bd86 : 0x789bb8,
        transparent: true,
        opacity: .25
      });

      const orbit = new THREE.Line(orbitGeometry, orbitMaterial);
      scene.add(orbit);

      // Planet mesh
      const planetGroup = new THREE.Group();
      scene.add(planetGroup);

      const geometry = new THREE.SphereGeometry(data.size, 40, 40);

      const material = new THREE.MeshStandardMaterial({
        color: data.color,
        roughness: .78,
        metalness: .08
      });

      const mesh = new THREE.Mesh(geometry, material);
      planetGroup.add(mesh);

      // Saturn's rings
      if (data.name === "SATURN") {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(.43, .75, 80),
          new THREE.MeshStandardMaterial({
            color: 0xd8c28d,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: .82,
            roughness: .8
          })
        );
        ring.rotation.x = Math.PI / 2.7;
        ring.rotation.y = .15;
        planetGroup.add(ring);
      }

      // Small atmospheric halo around planets
      const glow = new THREE.Mesh(
        new THREE.SphereGeometry(data.size * 1.3, 24, 24),
        new THREE.MeshBasicMaterial({
          color: data.color,
          transparent: true,
          opacity: .09
        })
      );
      planetGroup.add(glow);

      mesh.userData.planetIndex = index;

      planetObjects.push({
        group: planetGroup,
        mesh,
        data,
        phase: data.phase
      });
    });

    // Mouse interaction
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const mouse = { x: 0, y: 0 };
    let hoveredIndex = null;

    const onPointerMove = (event) => {
      const rect = container.getBoundingClientRect();

      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;

      pointer.x = (mouse.x / rect.width) * 2 - 1;
      pointer.y = -(mouse.y / rect.height) * 2 + 1;
    };

    const onPointerLeave = () => {
      hoveredIndex = null;
      setSelected(null);
    };

    const onClick = () => {
      if (hoveredIndex !== null) {
        const planet = planets[hoveredIndex];
        document.getElementById(planet.section)?.scrollIntoView({
          behavior: "smooth"
        });
      }
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("click", onClick);

    // Resize handling
    const onResize = () => {
      width = container.clientWidth;
      height = container.clientHeight;

      camera.aspect = width / height;
      camera.position.z = width < 600 ? 26 : 22;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    };

    window.addEventListener("resize", onResize);

    // Animation
    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();

      sun.rotation.y += .002;
      halo.scale.setScalar(1 + Math.sin(elapsed * 1.3) * .035);
      stars.rotation.z = Math.sin(elapsed * .025) * .02;

      planetObjects.forEach((object) => {
        const { data } = object;

        object.phase += data.speed * .0017;

        const angle = object.phase;

        object.group.position.set(
          Math.cos(angle) * data.radius,
          Math.sin(angle) * data.radius * .69,
          0
        );

        object.mesh.rotation.y += .008;
      });

      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(
        planetObjects.map(p => p.mesh)
      );

      let nextHovered = null;

      if (intersects.length) {
        nextHovered = intersects[0].object.userData.planetIndex;
      }

      if (nextHovered !== hoveredIndex) {
        hoveredIndex = nextHovered;

        if (hoveredIndex !== null) {
          const object = planetObjects[hoveredIndex];
          const position = object.group.position.clone();
          position.project(camera);

          setTooltipPosition({
            x: (position.x * .5 + .5) * 100,
            y: (-position.y * .5 + .5) * 100
          });

          setSelected(hoveredIndex);
        } else {
          setSelected(null);
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("click", onClick);

      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();

        if (object.material) {
          const materials = Array.isArray(object.material)
            ? object.material : [object.material];

          materials.forEach(material => {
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

  return (
    <div className="three-solar-wrap">
      <div className="three-solar-canvas" ref={containerRef} />

      {selected !== null && (
        <div
          className="three-planet-tooltip"
          style={{
            left: `${Math.min(tooltipPosition.x, 76)}%`,
            top: `${Math.max(tooltipPosition.y - 2, 5)}%`
          }}
        >
          <small>PLANET / {planets[selected].name}</small>
          <strong>{planets[selected].title}</strong>
          <p>{planets[selected].description}</p>
          <span>CLICK TO EXPLORE ↗</span>
        </div>
      )}
    </div>
  );
}
