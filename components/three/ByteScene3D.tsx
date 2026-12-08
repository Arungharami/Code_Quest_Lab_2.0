"use client";
/**
 * Real-time 3D Byte built from primitives with physically based (standard) materials.
 * This is a WebGL view rendered in the browser with Three.js — not a V-Ray render.
 */
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls, RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";

const WHITE = { color: "#f4f6f8", roughness: 0.45, metalness: 0.05 } as const;
const GRAPHITE = { color: "#334155", roughness: 0.6, metalness: 0.4 } as const;

function ByteModel({ cells, spin }: { cells: number; spin: boolean }) {
  const g = useRef<Group>(null);
  useFrame((_, dt) => {
    if (spin && g.current) g.current.rotation.y += dt * 0.35;
  });
  return (
    <group ref={g} position={[0, -0.6, 0]}>
      {/* treads */}
      {[-0.38, 0.38].map((x) => (
        <RoundedBox key={x} args={[0.42, 0.22, 0.6]} radius={0.1} position={[x, 0.11, 0]}>
          <meshStandardMaterial {...GRAPHITE} />
        </RoundedBox>
      ))}
      {/* body */}
      <RoundedBox args={[1, 0.68, 0.7]} radius={0.18} position={[0, 0.58, 0]}>
        <meshStandardMaterial {...WHITE} />
      </RoundedBox>
      {/* power meter */}
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} position={[-0.3 + i * 0.12, 0.58, 0.36]}>
          <boxGeometry args={[0.09, 0.16, 0.02]} />
          <meshStandardMaterial color={i < cells ? "#a3e635" : "#cbd5e1"} emissive={i < cells ? "#a3e635" : "#000"} emissiveIntensity={i < cells ? 0.6 : 0} />
        </mesh>
      ))}
      {/* neck */}
      <mesh position={[0, 0.98, 0]}>
        <cylinderGeometry args={[0.1, 0.12, 0.14, 24]} />
        <meshStandardMaterial {...GRAPHITE} />
      </mesh>
      {/* head */}
      <RoundedBox args={[1.28, 0.9, 0.8]} radius={0.26} position={[0, 1.48, 0]}>
        <meshStandardMaterial {...WHITE} />
      </RoundedBox>
      {/* face screen */}
      <RoundedBox args={[1, 0.62, 0.05]} radius={0.12} position={[0, 1.48, 0.39]}>
        <meshStandardMaterial color="#10233e" roughness={0.2} metalness={0.1} />
      </RoundedBox>
      {/* eyes */}
      {[-0.22, 0.22].map((x) => (
        <mesh key={x} position={[x, 1.54, 0.425]}>
          <sphereGeometry args={[0.07, 24, 24]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.4} />
        </mesh>
      ))}
      <mesh position={[0, 1.36, 0.42]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.13, 0.025, 12, 24, Math.PI]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2} />
      </mesh>
      {/* ear bolts */}
      {[-0.7, 0.7].map((x) => (
        <RoundedBox key={x} args={[0.14, 0.3, 0.3]} radius={0.05} position={[x, 1.48, 0]}>
          <meshStandardMaterial {...GRAPHITE} />
        </RoundedBox>
      ))}
      {/* antenna */}
      <mesh position={[0, 2.03, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.22, 12]} />
        <meshStandardMaterial {...GRAPHITE} />
      </mesh>
      <mesh position={[0, 2.18, 0]}>
        <sphereGeometry args={[0.08, 24, 24]} />
        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.4} />
      </mesh>
      {/* arms */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * 0.6, 0.55, 0]} rotation={[0, 0, s * 0.35]}>
            <capsuleGeometry args={[0.05, 0.36, 8, 16]} />
            <meshStandardMaterial {...GRAPHITE} />
          </mesh>
          <mesh position={[s * 0.68, 0.33, 0]}>
            <sphereGeometry args={[0.09, 24, 24]} />
            <meshStandardMaterial color="#fbbf24" roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function ByteScene3D({ cells = 0, spin = true }: { cells?: number; spin?: boolean }) {
  return (
    <Canvas camera={{ position: [2.4, 1.5, 4.6], fov: 38 }} dpr={[1, 1.75]} gl={{ antialias: true, powerPreference: "low-power" }}>
      <color attach="background" args={["#081426"]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 3]} intensity={1.6} castShadow />
      <pointLight position={[-2, 1.5, 1.5]} color="#22d3ee" intensity={6} />
      <pointLight position={[2, 0.5, -1.5]} color="#8b5cf6" intensity={5} />
      <hemisphereLight args={["#dbeafe", "#0b1a33", 0.6]} />
      <ByteModel cells={cells} spin={spin} />
      <ContactShadows position={[0, -0.6, 0]} opacity={0.55} scale={5} blur={2.4} far={2} />
      <OrbitControls target={[0, 0.55, 0]} enablePan={false} minDistance={3} maxDistance={7} maxPolarAngle={Math.PI / 1.9} />
    </Canvas>
  );
}
