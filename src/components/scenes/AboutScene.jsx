import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function Gear({
  radius = 0.9,
  teethCount = 12,
  thickness = 0.25,
  bodyColor = "#0f0f13",
  coreColor = "#4d7cff",
  toothColor = "#8b5cf6",
  position = [0, 0, 0],
  rotationSpeed = 1,
}) {
  const groupRef = useRef();
  const teeth = Array.from({ length: teethCount });

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.z += delta * 0.15 * rotationSpeed;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* main gear disc */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius, radius, thickness, 32]} />
        <meshStandardMaterial color={bodyColor} metalness={0.75} roughness={0.25} />
      </mesh>

      {/* glowing hub */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius * 0.35, radius * 0.35, thickness + 0.03, 32]} />
        <meshStandardMaterial
          color={coreColor}
          emissive={coreColor}
          emissiveIntensity={0.6}
          metalness={0.4}
          roughness={0.2}
        />
      </mesh>

      {/* teeth around the rim */}
      {teeth.map((_, i) => {
        const angle = (i / teethCount) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        return (
          <mesh key={i} position={[x, y, 0]} rotation={[0, 0, angle]}>
            <boxGeometry args={[radius * 0.24, radius * 0.18, thickness]} />
            <meshStandardMaterial color={toothColor} metalness={0.8} roughness={0.2} />
          </mesh>
        );
      })}
    </group>
  );
}

function GearAssembly({ reducedMotion }) {
  return (
    <Float speed={reducedMotion ? 0 : 1} rotationIntensity={0.3} floatIntensity={0.9}>
      <group rotation={[0.4, 0.5, 0]}>
        {/* main gear */}
        <Gear
          radius={0.95}
          teethCount={14}
          position={[0, 0, 0]}
          rotationSpeed={reducedMotion ? 0 : 0.6}
        />
        {/* smaller interlocking gear, offset behind */}
        <Gear
          radius={0.55}
          teethCount={10}
          bodyColor="#141018"
          coreColor="#8b5cf6"
          toothColor="#4d7cff"
          position={[-0.95, -0.75, -0.15]}
          rotationSpeed={reducedMotion ? 0 : -0.9}
        />
      </group>
    </Float>
  );
}

export default function AboutScene({ reducedMotion }) {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 40 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 2, 4]} intensity={30} color="#4d7cff" />
      <pointLight position={[-3, -2, -2]} intensity={15} color="#8b5cf6" />
      <GearAssembly reducedMotion={reducedMotion} />
    </Canvas>
  );
}
