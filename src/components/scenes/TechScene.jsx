import { Canvas } from "@react-three/fiber";
import { FloatingShape, ParticleField } from "../Scene";

export default function TechScene({ reducedMotion }) {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 2, 4]} intensity={25} color="#4d7cff" />
      <FloatingShape position={[5, 2, -4]} geometry="octahedron" scale={0.6} wireframe color="#4d7cff" speed={reducedMotion ? 0 : 1} />
      <FloatingShape position={[-5, -2, -5]} geometry="torus" scale={0.7} wireframe color="#8b5cf6" speed={reducedMotion ? 0 : 0.8} />
      {!reducedMotion && <ParticleField count={100} radius={7} />}
    </Canvas>
  );
}
