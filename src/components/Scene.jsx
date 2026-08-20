import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

/**
 * A single floating geometric object. Wrapped in drei's <Float> for
 * a gentle idle bob + rotation, so we don't hand-roll that animation
 * for every instance.
 */
export function FloatingShape({
  position = [0, 0, 0],
  geometry = "icosahedron",
  scale = 1,
  color = "#4d7cff",
  glass = false,
  wireframe = false,
  speed = 1,
  floatIntensity = 1,
}) {
  const mesh = useRef();

  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={floatIntensity}>
      <mesh ref={mesh} position={position} scale={scale}>
        {geometry === "icosahedron" && <icosahedronGeometry args={[1, 0]} />}
        {geometry === "torus" && <torusGeometry args={[1, 0.32, 24, 96]} />}
        {geometry === "box" && <boxGeometry args={[1, 1, 1]} />}
        {geometry === "octahedron" && <octahedronGeometry args={[1, 0]} />}

        {glass ? (
          <MeshTransmissionMaterial
            thickness={0.6}
            roughness={0.08}
            transmission={1}
            ior={1.2}
            chromaticAberration={0.02}
            backside
            color={color}
          />
        ) : wireframe ? (
          <meshBasicMaterial color={color} wireframe transparent opacity={0.5} />
        ) : (
          <meshStandardMaterial
            color={color}
            roughness={0.25}
            metalness={0.6}
            emissive={color}
            emissiveIntensity={0.15}
          />
        )}
      </mesh>
    </Float>
  );
}

/**
 * Lightweight ambient particle field — plain points, not per-particle
 * meshes, so it stays cheap even at a few hundred points.
 */
export function ParticleField({ count = 220, radius = 9, color = "#8b5cf6" }) {
  const points = useRef();

  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = radius * (0.4 + Math.random() * 0.6);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
    positions[i * 3 + 2] = r * Math.cos(phi);
  }

  useFrame((_, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color={color} transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

/**
 * Wraps its children in a group that subtly rotates toward the
 * pointer position — used for the "camera reacts to mouse" effect
 * without actually moving the camera (cheaper, and avoids nausea).
 */
export function MouseParallaxGroup({ children, strength = 0.18 }) {
  const group = useRef();

  useFrame((state) => {
    if (!group.current) return;
    const { pointer } = state;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      pointer.x * strength,
      0.04
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -pointer.y * strength,
      0.04
    );
  });

  return <group ref={group}>{children}</group>;
}
