
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    camera.position.z = 9;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    container.appendChild(renderer.domElement);

    const sculpture = new THREE.Group();
    sculpture.position.set(3.3, 0, 0);
    scene.add(sculpture);

    const gold = new THREE.MeshStandardMaterial({
      color: 0xc5ae83,
      metalness: 0.85,
      roughness: 0.22,
      transparent: true,
      opacity: 0.8,
    });

    const rings = [];

    for (let i = 0; i < 5; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.2 + i * 0.24, 0.009, 8, 150),
        gold
      );

      ring.rotation.x = Math.PI / 2.4;
      ring.rotation.y = i * 0.3;
      ring.rotation.z = i * 0.4;

      sculpture.add(ring);
      rings.push(ring);
    }

    const sphere = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.55, 3),
      new THREE.MeshStandardMaterial({
        color: 0xd9c7a1,
        metalness: 0.75,
        roughness: 0.3,
        wireframe: true,
      })
    );

    sculpture.add(sphere);

    const ambient = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambient);

    const point = new THREE.PointLight(0xd9c7a1, 25);
    point.position.set(3, 4, 5);
    scene.add(point);

    const particlesGeometry = new THREE.BufferGeometry();
    const positions = [];

    for (let i = 0; i < 250; i++) {
      positions.push(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 5
      );
    }

    particlesGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
      color: 0xd9c7a1,
      size: 0.018,
      transparent: true,
      opacity: 0.55,
    });

    const particles = new THREE.Points(
      particlesGeometry,
      particlesMaterial
    );

    scene.add(particles);

    let frame;
    let pointerX = 0;
    let pointerY = 0;

    const handleMouse = (event) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 0.3;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 0.3;
    };

    const animate = () => {
      frame = requestAnimationFrame(animate);

      sculpture.rotation.y += 0.0015;
      sculpture.rotation.x += 0.0005;

      sculpture.rotation.y += (pointerX - sculpture.rotation.y * 0.08) * 0.002;
      sculpture.rotation.x += (pointerY - sculpture.rotation.x * 0.08) * 0.002;

      rings.forEach((ring, index) => {
        ring.rotation.z += 0.0003 * (index + 1);
      });

      particles.rotation.y += 0.0002;

      renderer.render(scene, camera);
    };

    animate();

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handleMouse);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMouse);

      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material && object.material !== gold) {
          object.material.dispose();
        }
      });

      gold.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="three-layer" />;
}
