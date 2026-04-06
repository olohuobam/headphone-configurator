"use client";

import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HeadphoneModelProps {
  earcupColor: string;
  headbandColor: string;
  accentColor: string;
  roughness: number;
  metalness: number;
  autoRotate: boolean;
}

export default function HeadphoneModel({
  earcupColor,
  headbandColor,
  accentColor,
  roughness,
  metalness,
  autoRotate,
}: HeadphoneModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  const earcupMatL = useRef<THREE.MeshStandardMaterial>(null);
  const earcupMatR = useRef<THREE.MeshStandardMaterial>(null);
  const headbandMat = useRef<THREE.MeshStandardMaterial>(null);
  const accentMatL = useRef<THREE.MeshStandardMaterial>(null);
  const accentMatR = useRef<THREE.MeshStandardMaterial>(null);
  const cushionMatL = useRef<THREE.MeshStandardMaterial>(null);
  const cushionMatR = useRef<THREE.MeshStandardMaterial>(null);

  useEffect(() => {
    [earcupMatL, earcupMatR].forEach((mat) => {
      if (mat.current) {
        mat.current.color.set(earcupColor);
        mat.current.roughness = roughness;
        mat.current.metalness = metalness;
        mat.current.needsUpdate = true;
      }
    });
  }, [earcupColor, roughness, metalness]);

  useEffect(() => {
    if (headbandMat.current) {
      headbandMat.current.color.set(headbandColor);
      headbandMat.current.roughness = roughness;
      headbandMat.current.metalness = metalness;
      headbandMat.current.needsUpdate = true;
    }
  }, [headbandColor, roughness, metalness]);

  useEffect(() => {
    [accentMatL, accentMatR].forEach((mat) => {
      if (mat.current) {
        mat.current.color.set(accentColor);
        mat.current.roughness = 0.2;
        mat.current.metalness = 0.9;
        mat.current.needsUpdate = true;
      }
    });
  }, [accentColor]);

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} rotation={[0.1, 0, 0]}>

      {/* ── HEADBAND ARC ── */}
      <mesh position={[0, 1.1, 0]}>
        <torusGeometry args={[1.05, 0.075, 20, 100, Math.PI]} />
        <meshStandardMaterial ref={headbandMat} color={headbandColor} roughness={roughness} metalness={metalness} />
      </mesh>

      {/* Headband top cushion */}
      <mesh position={[0, 1.65, 0]}>
        <capsuleGeometry args={[0.06, 0.7, 16, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.95} metalness={0} />
      </mesh>

      {/* ── LEFT ARM ── */}
      <mesh position={[-0.92, 0.3, 0]} rotation={[0, 0, 0.32]}>
        <capsuleGeometry args={[0.045, 0.75, 16, 16]} />
        <meshStandardMaterial color={headbandColor} roughness={roughness} metalness={metalness} />
      </mesh>

      {/* ── RIGHT ARM ── */}
      <mesh position={[0.92, 0.3, 0]} rotation={[0, 0, -0.32]}>
        <capsuleGeometry args={[0.045, 0.75, 16, 16]} />
        <meshStandardMaterial color={headbandColor} roughness={roughness} metalness={metalness} />
      </mesh>

      {/* ══════════════════════════════
           LEFT EARCUP
      ══════════════════════════════ */}

      {/* Outer dome shell */}
      <mesh position={[-1.18, -0.18, 0]} rotation={[0, Math.PI / 2, 0]}>
        <sphereGeometry args={[0.42, 64, 64, 0, Math.PI * 2, 0, Math.PI / 1.7]} />
        <meshStandardMaterial ref={earcupMatL} color={earcupColor} roughness={roughness} metalness={metalness} side={THREE.DoubleSide} />
      </mesh>

      {/* Cup rim ring */}
      <mesh position={[-1.18, -0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.4, 0.03, 20, 64]} />
        <meshStandardMaterial ref={accentMatL} color={accentColor} roughness={0.2} metalness={0.9} />
      </mesh>

      {/* Ear cushion (oval torus around opening) */}
      <mesh position={[-1.18, -0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.32, 0.085, 20, 64]} />
        <meshStandardMaterial ref={cushionMatL} color="#111111" roughness={0.98} metalness={0} />
      </mesh>

      {/* Inner cup face */}
      <mesh position={[-1.56, -0.18, 0]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.28, 64]} />
        <meshStandardMaterial color="#0d0d0d" roughness={0.9} metalness={0.1} />
      </mesh>

      {/* Driver grille dot */}
      <mesh position={[-1.55, -0.18, 0]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.1, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.6} metalness={0.3} />
      </mesh>

      {/* ══════════════════════════════
           RIGHT EARCUP
      ══════════════════════════════ */}

      {/* Outer dome shell */}
      <mesh position={[1.18, -0.18, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <sphereGeometry args={[0.42, 64, 64, 0, Math.PI * 2, 0, Math.PI / 1.7]} />
        <meshStandardMaterial ref={earcupMatR} color={earcupColor} roughness={roughness} metalness={metalness} side={THREE.DoubleSide} />
      </mesh>

      {/* Cup rim ring */}
      <mesh position={[1.18, -0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.4, 0.03, 20, 64]} />
        <meshStandardMaterial ref={accentMatR} color={accentColor} roughness={0.2} metalness={0.9} />
      </mesh>

      {/* Ear cushion */}
      <mesh position={[1.18, -0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.32, 0.085, 20, 64]} />
        <meshStandardMaterial ref={cushionMatR} color="#111111" roughness={0.98} metalness={0} />
      </mesh>

      {/* Inner cup face */}
      <mesh position={[1.56, -0.18, 0]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.28, 64]} />
        <meshStandardMaterial color="#0d0d0d" roughness={0.9} metalness={0.1} />
      </mesh>

      {/* Driver grille dot */}
      <mesh position={[1.55, -0.18, 0]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.1, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.6} metalness={0.3} />
      </mesh>

    </group>
  );
}