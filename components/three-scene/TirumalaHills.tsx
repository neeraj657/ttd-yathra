"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface TirumalaHillsProps {
  progress: number;
  highlightedMilestone: number;
}

export function TirumalaHills({
  progress,
  highlightedMilestone,
}: TirumalaHillsProps) {
  const groupRef = useRef<THREE.Group>(null);
  const travelerRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // 3D Pilgrimage Curve (From Alipiri bottom left up through 7 hills to summit)
  const curve = useMemo(() => {
    const points = [
      new THREE.Vector3(-4, -1.8, 2),   // Alipiri Foot
      new THREE.Vector3(-2.8, -1.2, 1.2),
      new THREE.Vector3(-1.8, -0.6, 0.4), // Galigopuram
      new THREE.Vector3(-0.5, 0.1, -0.2),
      new THREE.Vector3(0.8, 0.8, 0.1),   // Mokalla Mitta
      new THREE.Vector3(1.8, 1.4, -0.5),
      new THREE.Vector3(2.5, 1.9, 0),     // Tirumala Ananda Nilayam Summit
    ];
    return new THREE.CatmullRomCurve3(points);
  }, []);

  // Curve geometry for the glowing sacred path
  const pathGeometry = useMemo(() => {
    return new THREE.TubeGeometry(curve, 64, 0.06, 8, false);
  }, [curve]);

  // Sacred Floating Stardust Particles
  const [particlePositions, particleCount] = useMemo(() => {
    const count = 120;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return [positions, count];
  }, []);

  // Milestones 3D Coordinates
  const milestoneCoords = useMemo(() => {
    return [
      curve.getPointAt(0.0),  // Alipiri
      curve.getPointAt(0.35), // Galigopuram
      curve.getPointAt(0.70), // Mokalla Mitta
      curve.getPointAt(1.0),  // Summit Temple
    ];
  }, [curve]);

  // Frame animation loop
  useFrame((state, delta) => {
    // Gentle rotation of the entire mountain scene
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.1;
    }

    // Move the traveler beacon along the route based on time + interactive progress
    if (travelerRef.current) {
      const loopT = (state.clock.elapsedTime * 0.08 + progress) % 1;
      const point = curve.getPointAt(loopT);
      travelerRef.current.position.copy(point);
    }

    // Slowly drift the particles
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.03;
      particlesRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      {/* --- Stylized Sacred Seshachalam 7 Mountain Ranges --- */}
      
      {/* Base Hill 1 (Alipiri / Western ridge) */}
      <mesh position={[-4, -2.5, 0]} castShadow receiveShadow>
        <coneGeometry args={[2.5, 3.2, 5]} />
        <meshStandardMaterial
          color="#3B261D"
          roughness={0.8}
          flatShading
        />
      </mesh>

      {/* Hill 2 & 3 (Mid-way Garudadri & Seshadri peaks) */}
      <mesh position={[-1.8, -1.2, -1]} castShadow receiveShadow>
        <coneGeometry args={[2.8, 4.0, 6]} />
        <meshStandardMaterial
          color="#2F1E16"
          roughness={0.85}
          flatShading
        />
      </mesh>

      <mesh position={[-0.2, -0.6, 0.8]} castShadow receiveShadow>
        <coneGeometry args={[2.4, 3.8, 5]} />
        <meshStandardMaterial
          color="#422B20"
          roughness={0.8}
          flatShading
        />
      </mesh>

      {/* Hill 4 & 5 (Mokalla Mitta & Narayanadri) */}
      <mesh position={[1.0, 0.2, -0.8]} castShadow receiveShadow>
        <coneGeometry args={[2.6, 4.5, 6]} />
        <meshStandardMaterial
          color="#352118"
          roughness={0.85}
          flatShading
        />
      </mesh>

      {/* Holy Summit Peak: Venkatadri (Lord Balaji's Divine Abode) */}
      <mesh position={[2.6, 0.6, 0]} castShadow receiveShadow>
        <coneGeometry args={[2.5, 4.2, 6]} />
        <meshStandardMaterial
          color="#4E3326"
          roughness={0.75}
          flatShading
        />
      </mesh>

      {/* Base Earth Terrain Plate */}
      <mesh position={[0, -3.2, 0]} receiveShadow>
        <cylinderGeometry args={[7, 7.5, 1, 16]} />
        <meshStandardMaterial color="#1E1410" roughness={0.9} />
      </mesh>

      {/* --- Golden Temple Sanctum (Ananda Nilayam Shikhara) at the Summit --- */}
      <group position={[2.5, 2.0, 0]}>
        {/* Temple Base Mandapam */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.9, 0.4, 0.9]} />
          <meshStandardMaterial
            color="#E5A93B"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Tier 1 Gopuram / Vimana */}
        <mesh position={[0, 0.35, 0]} castShadow>
          <boxGeometry args={[0.7, 0.35, 0.7]} />
          <meshStandardMaterial
            color="#C98A2C"
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>

        {/* Golden Shikhara Pyramid */}
        <mesh position={[0, 0.75, 0]} castShadow>
          <coneGeometry args={[0.45, 0.6, 4]} />
          <meshStandardMaterial
            color="#F5B83D"
            metalness={0.9}
            roughness={0.1}
            emissive="#D97706"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Golden Kalasam Crown */}
        <mesh position={[0, 1.12, 0]}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshStandardMaterial
            color="#FFF4D0"
            emissive="#FBBF24"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Divine Aura Light around Temple */}
        <pointLight color="#FBBF24" intensity={2.5} distance={4} />
      </group>

      {/* --- Glowing Sacred Pilgrimage Pathway --- */}
      <mesh geometry={pathGeometry}>
        <meshStandardMaterial
          color="#E5A93B"
          emissive="#D97706"
          emissiveIntensity={0.65}
          roughness={0.3}
        />
      </mesh>

      {/* --- Interactive / Animated Milestone Nodes --- */}
      {milestoneCoords.map((coord, idx) => {
        const isHighlighted = highlightedMilestone === idx;
        return (
          <group key={idx} position={[coord.x, coord.y + 0.1, coord.z]}>
            <mesh>
              <sphereGeometry args={[isHighlighted ? 0.18 : 0.12, 16, 16]} />
              <meshStandardMaterial
                color={isHighlighted ? "#FFFFFF" : "#FBBF24"}
                emissive={isHighlighted ? "#FFFFFF" : "#C98A2C"}
                emissiveIntensity={isHighlighted ? 1.0 : 0.6}
              />
            </mesh>
            {isHighlighted && (
              <pointLight color="#FFF" intensity={1.5} distance={2} />
            )}
          </group>
        );
      })}

      {/* --- Moving Pilgrim Beacon / Traveler Sphere --- */}
      <mesh ref={travelerRef}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#FBBF24"
          emissiveIntensity={1.2}
        />
        <pointLight color="#FFE082" intensity={1.8} distance={2.5} />
      </mesh>

      {/* --- Floating Sacred Stardust Particles --- */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#F5B83D"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
