import React, { Suspense, lazy } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';

const Model = lazy(() => import('./Model'));

export default function AIAssistant() {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas 
        frameloop="always" 
        camera={{ position: [0.3, 0.2, 3.2], fov: 30 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
        style={{ pointerEvents: 'auto' }}
      >
        {/* Ambient — low, for depth */}
        <ambientLight intensity={0.25} />
        {/* Front/Key light — white, from upper-right-front */}
        <directionalLight position={[2, 2, 2]} intensity={0.8} color="#ffffff" />
        {/* Rim/Back light — cyan, from upper-left-back for edge separation */}
        <directionalLight position={[-2, 2, -2]} intensity={1.2} color="#00e5ff" />
        {/* Subtle fill from below to soften chin shadows */}
        <directionalLight position={[0, -1, 1]} intensity={0.15} color="#00e5ff" />
        
        <Suspense fallback={null}>
          <Model url="/models/character.glb" />
          <Environment preset="city" environmentIntensity={0.1} />
        </Suspense>
      </Canvas>
    </div>
  );
}
