import { Canvas } from "@react-three/fiber";
import { FloatingShape, ParticleField } from "../Scene";

export default function CreativeScene({ reducedMotion }) {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 3, 5]} intensity={30} color="#8b5cf6" />
      <FloatingShape position={[0, 0, -4]} geometry="torus" scale={2.2} wireframe color="#4d7cff" speed={reducedMotion ? 0 : 0.6} floatIntensity={0.6} />
      {!reducedMotion && <ParticleField count={140} radius={8} color="#4d7cff" />}
    </Canvas>
  );
}
