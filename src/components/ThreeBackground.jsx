import { useEffect } from "react";
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  BufferGeometry,
  Float32BufferAttribute,
  Color,
  PointsMaterial,
  Points,
  TorusGeometry,
  MeshBasicMaterial,
  Mesh,
  IcosahedronGeometry,
  OctahedronGeometry,
  AdditiveBlending,
} from "three";

export default function ThreeBackground() {
  useEffect(() => {
    let resizeListener = null;
    let mouseMoveListener = null;
    let animationFrameId = null;
    let renderer;
    let camera;
    let scene;
    let particles;
    let torus;
    let icosahedron;
    let octahedron;
    let mouseX = 0;
    let mouseY = 0;

    const initThree = () => {
      const canvas = document.getElementById("three-canvas");
      if (!canvas) return;

      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      scene = new Scene();
      scene.background = new Color(0x020606);
      camera = new PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.set(0, 0, 28);

      const createParticles = (count, size, opacity, spread, brightness = 0.6) => {
        const geometry = new BufferGeometry();
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const colorPalette = [
          new Color(0x00f5a0),
          new Color(0x00d9f5),
          new Color(0x16a34a),
          new Color(0x22d3ee),
        ];

        for (let i = 0; i < count; i += 1) {
          positions[i * 3] = (Math.random() - 0.5) * spread;
          positions[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.65;
          positions[i * 3 + 2] = (Math.random() - 0.5) * spread;

          const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
          const intensity = brightness + Math.random() * 0.4;
          colors[i * 3] = color.r * intensity;
          colors[i * 3 + 1] = color.g * intensity;
          colors[i * 3 + 2] = color.b * intensity;
        }

        geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
        geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));

        return new Points(
          geometry,
          new PointsMaterial({
            size,
            vertexColors: true,
            transparent: true,
            opacity,
            blending: AdditiveBlending,
            depthWrite: false,
          })
        );
      };

      particles = createParticles(1300, 0.18, 0.55, 190);
      scene.add(particles);

      const glowParticles = createParticles(450, 0.08, 0.18, 240, 0.6);
      glowParticles.position.set(0, -12, -14);
      scene.add(glowParticles);

      const torusGeometry = new TorusGeometry(12, 0.2, 16, 120);
      const torusMaterial = new MeshBasicMaterial({
        color: 0x00f5a0,
        wireframe: true,
        transparent: true,
        opacity: 0.14,
      });
      torus = new Mesh(torusGeometry, torusMaterial);
      torus.position.set(14, -6, -12);
      torus.rotation.x = 0.35;
      scene.add(torus);

      const icosaGeometry = new IcosahedronGeometry(6, 1);
      const icosaMaterial = new MeshBasicMaterial({
        color: 0x00d9f5,
        wireframe: true,
        transparent: true,
        opacity: 0.09,
      });
      icosahedron = new Mesh(icosaGeometry, icosaMaterial);
      icosahedron.position.set(-16, 10, -16);
      scene.add(icosahedron);

      const octaGeometry = new OctahedronGeometry(4.5, 0);
      const octaMaterial = new MeshBasicMaterial({
        color: 0x00f5a0,
        wireframe: true,
        transparent: true,
        opacity: 0.08,
      });
      octahedron = new Mesh(octaGeometry, octaMaterial);
      octahedron.position.set(11, 12, -9);
      scene.add(octahedron);

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);

        particles.rotation.y += 0.0003;
        particles.rotation.x += 0.0001;

        torus.rotation.x += 0.003;
        torus.rotation.y += 0.005;

        icosahedron.rotation.x += 0.002;
        icosahedron.rotation.z += 0.003;

        octahedron.rotation.y += 0.004;
        octahedron.rotation.z += 0.002;

        camera.position.x += (mouseX * 3 - camera.position.x) * 0.02;
        camera.position.y += (-mouseY * 3 - camera.position.y) * 0.02;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
      };

      mouseMoveListener = (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };

      document.addEventListener("mousemove", mouseMoveListener);

      resizeListener = () => {
        if (!camera || !renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener("resize", resizeListener);
      animate();
    };

    initThree();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (mouseMoveListener) document.removeEventListener("mousemove", mouseMoveListener);
      if (resizeListener) window.removeEventListener("resize", resizeListener);
      if (renderer) {
        renderer.dispose();
      }
    };
  }, []);

  return (
    <>
      <canvas
        id="three-canvas"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 15% 20%, rgba(0,245,160,0.16), transparent 26%), radial-gradient(circle at 85% 18%, rgba(34,211,238,0.10), transparent 20%), radial-gradient(circle at 52% 86%, rgba(16,185,129,0.08), transparent 28%)",
        }}
      />
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-28 h-80 w-80 rounded-full bg-green-500/10 blur-3xl" />
        <div className="absolute top-1/3 -right-28 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute -bottom-36 left-1/3 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />

        <svg
          className="absolute top-12 right-6 h-48 w-48 opacity-20"
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 94C34 28 110 4 168 36C218 64 232 138 188 182C144 226 66 220 34 166"
            stroke="url(#topGradient)"
            strokeWidth="2.5"
          />
          <circle cx="170" cy="48" r="8" fill="#00f5a0" />
          <defs>
            <linearGradient id="topGradient" x1="18" y1="30" x2="206" y2="188" gradientUnits="userSpaceOnUse">
              <stop stopColor="#00f5a0" />
              <stop offset="1" stopColor="#00d9f5" />
            </linearGradient>
          </defs>
        </svg>

        <svg
          className="absolute bottom-10 left-8 h-56 w-56 opacity-15"
          viewBox="0 0 240 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M34 182C18 112 56 44 122 28C186 12 232 66 212 130C198 176 152 218 88 206"
            stroke="url(#bottomGradient)"
            strokeWidth="2.5"
          />
          <path
            d="M72 150C70 124 86 100 112 94C138 88 164 102 172 126"
            stroke="#00f5a0"
            strokeOpacity="0.7"
            strokeWidth="2"
          />
          <defs>
            <linearGradient id="bottomGradient" x1="24" y1="30" x2="210" y2="210" gradientUnits="userSpaceOnUse">
              <stop stopColor="#22d3ee" />
              <stop offset="1" stopColor="#16a34a" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </>
  );
}
