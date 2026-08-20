import { Canvas } from "@react-three/fiber";
import { FloatingShape, ParticleField, MouseParallaxGroup } from "../Scene";

// Split into its own chunk (lazy-loaded from Hero.jsx) so the initial
// JS bundle stays light and hero text/CTAs paint before three.js loads.
export default function HeroScene({ isMobile, reducedMotion }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 3, 5]} intensity={40} color="#4d7cff" />
      <pointLight position={[-4, -2, -3]} intensity={20} color="#8b5cf6" />

      <MouseParallaxGroup strength={reducedMotion ? 0 : 0.22}>
        <FloatingShape position={[2.4, 0.8, -1]} geometry="icosahedron" scale={1.15} glass color="#4d7cff" speed={reducedMotion ? 0 : 1.2} />
        <FloatingShape position={[-2.6, -0.6, -2]} geometry="torus" scale={0.85} color="#8b5cf6" speed={reducedMotion ? 0 : 0.9} />
        <FloatingShape position={[-1.6, 1.6, -3]} geometry="octahedron" scale={0.55} wireframe color="#4d7cff" speed={reducedMotion ? 0 : 1.4} floatIntensity={2} />
        {!isMobile && (
          <FloatingShape position={[3, -1.8, -3.5]} geometry="box" scale={0.4} wireframe color="#8b5cf6" speed={reducedMotion ? 0 : 1.6} floatIntensity={1.6} />
        )}
        {!reducedMotion && <ParticleField count={isMobile ? 90 : 220} />}
      </MouseParallaxGroup>
    </Canvas>
  );
}
