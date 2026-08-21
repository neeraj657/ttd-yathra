"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { TirumalaHills } from "./TirumalaHills";
import { JourneyFallback } from "./JourneyFallback";

interface JourneyCanvasProps {
  progress: number;
  highlightedMilestone: number;
}

export function JourneyCanvas({
  progress,
  highlightedMilestone,
}: JourneyCanvasProps) {
  return (
    <div className="w-full h-full min-h-[440px] sm:min-h-[500px] relative rounded-3xl overflow-hidden bg-[#1A120E]">
      <Canvas
        shadows
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        <PerspectiveCamera makeDefault position={[0, 1.5, 7.5]} fov={45} />
        
        {/* Soft Golden Spiritual Lighting */}
        <ambientLight intensity={0.8} color="#FFE6C2" />
        
        {/* Main Sun Light illuminating temple peaks */}
        <directionalLight
          position={[6, 8, 5]}
          intensity={1.8}
          color="#FFF2D6"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        
        {/* Fill Light for subtle shadows */}
        <directionalLight
          position={[-6, 3, -4]}
          intensity={0.5}
          color="#854D0E"
        />

        <Suspense fallback={null}>
          <TirumalaHills
            progress={progress}
            highlightedMilestone={highlightedMilestone}
          />
        </Suspense>

        {/* Orbit Camera controls with limited angle for optimal aesthetic framing */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3.5}
          maxPolarAngle={Math.PI / 2.1}
          minAzimuthAngle={-Math.PI / 4}
          maxAzimuthAngle={Math.PI / 4}
          rotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}
