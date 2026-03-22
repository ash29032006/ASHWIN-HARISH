import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Model({ url }) {
  const group = useRef();
  const { scene, animations } = useGLTF(url);
  const { actions } = useAnimations(animations, group);
  
  const headRef = useRef();
  const neckRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();

  // We MUST store the initial rotations and interpolate an independent state. 
  // Otherwise, the animation mixer will reset rotations to 0 every frame
  // and we'll only ever reach 5% of the target (barely moving).
  const initRots = useRef({
    head: new THREE.Euler(),
    neck: new THREE.Euler(),
    lEye: new THREE.Euler(),
    rEye: new THREE.Euler(),
  });

  const mouse = useRef({ x: 0, y: 0 });
  
  // Independent smoothed rotation to prevent animation overrides
  const tracked = useRef({
    head: { x: 0, y: 0 },
    neck: { x: 0, y: 0 },
    eyes: { x: 0, y: 0 }
  });

  // Blink state
  const blinkState = useRef({ nextBlink: 2, isBlinking: false, blinkTimer: 0 });

  // The GLB is inherently twisted 45 degrees — correct it
  const baseRotationY = Math.PI / 4; 
  // Chest-up framing: raise the model so only chest and above is visible
  const baseY = -3.1;

  // Play the first animation (idle) if available
  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const firstActionKey = Object.keys(actions)[0];
      const action = actions[firstActionKey];
      if (action) {
        action.play();
      }
    }
  }, [actions]);

  // 1. Target Bone
  useEffect(() => {
    let eyesDetected = false;
    scene.traverse((obj) => {
      if (obj.isBone) {
        const name = obj.name.toLowerCase();

        if (name.includes("head") && !headRef.current) {
          headRef.current = obj;
          initRots.current.head.copy(obj.rotation);
        }
        if (name.includes("neck") && !neckRef.current) {
          neckRef.current = obj;
          initRots.current.neck.copy(obj.rotation);
        }

        if (name.includes("eye")) {
          if ((name.includes("left") || name.includes("l")) && !leftEyeRef.current) {
            leftEyeRef.current = obj;
            initRots.current.lEye.copy(obj.rotation);
          } else if ((name.includes("right") || name.includes("r")) && !rightEyeRef.current) {
            rightEyeRef.current = obj;
            initRots.current.rEye.copy(obj.rotation);
          }
        }
      }
    });
  }, [scene]);

  // Life Signal Sequence
  const lookSequence = useRef(0);
  useEffect(() => {
    setTimeout(() => { lookSequence.current = 1; }, 400); // look right
    setTimeout(() => { lookSequence.current = 2; }, 700); // look left
    setTimeout(() => { lookSequence.current = 3; }, 1000); // neutral
    setTimeout(() => { lookSequence.current = 4; }, 1200); // done, hand over to mouse
  }, []);

  // 2. Cursor Tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Priority 1 ensures this overrides keyframes placed by @react-three/drei useAnimations
  useFrame((frameState, delta) => {
    if (!group.current) return;

    const elapsed = frameState.clock.elapsedTime;

    // ─── 1. Subtle Breathing & Scale ───
    const breathingOffset = Math.sin(elapsed * 1.5) * 0.008;
    const breathScale = 1.0 + Math.sin(elapsed * 1.5) * 0.002;
    
    group.current.position.y = THREE.MathUtils.lerp(
      group.current.position.y,
      baseY + breathingOffset,
      0.04
    );
    group.current.scale.setScalar(THREE.MathUtils.lerp(
      group.current.scale.x,
      2.16 * breathScale, // Increased scale ~20%
      0.04
    ));

    // ─── 3. Head & Neck & Eye Cursor Tracking ───
    if (headRef.current) {
      let headTargetY = mouse.current.x * 0.4; // Slightly increased responsiveness
      let headTargetX = mouse.current.y * 0.25;
      
      let eyeTargetY = mouse.current.x * 0.8; // Eyes clearly track further
      let eyeTargetX = mouse.current.y * 0.5;

      // Handle Initial Life Sequence Overrides
      if (lookSequence.current === 1) { headTargetY = 0.5; eyeTargetY = 0.8; headTargetX = 0; }
      else if (lookSequence.current === 2) { headTargetY = -0.5; eyeTargetY = -0.8; headTargetX = 0; }
      else if (lookSequence.current === 3) { headTargetY = 0; eyeTargetY = 0; headTargetX = 0; }

      // Idle Micro Motion (sine wave) overlays the target
      const idleMotionY = Math.sin(elapsed * 0.8) * 0.06;
      const idleMotionX = Math.cos(elapsed * 0.5) * 0.03;

      headTargetY += idleMotionY;
      headTargetX += idleMotionX;
      eyeTargetY += idleMotionY;
      eyeTargetX += idleMotionX;

      // Track relative to offset to prevent fighting `useAnimations`
      tracked.current.head.y += (headTargetY - tracked.current.head.y) * 0.1; // Faster interpolation
      tracked.current.head.x += (headTargetX - tracked.current.head.x) * 0.1;

      // Apply Base + Offset
      headRef.current.rotation.y = initRots.current.head.y + tracked.current.head.y;
      headRef.current.rotation.x = initRots.current.head.x + tracked.current.head.x;

      // NECK
      if (neckRef.current) {
        const neckTargetY = headTargetY * 0.4;
        const neckTargetX = headTargetX * 0.4;
        
        tracked.current.neck.y += (neckTargetY - tracked.current.neck.y) * 0.1;
        tracked.current.neck.x += (neckTargetX - tracked.current.neck.x) * 0.1;

        neckRef.current.rotation.y = initRots.current.neck.y + tracked.current.neck.y;
        neckRef.current.rotation.x = initRots.current.neck.x + tracked.current.neck.x;
      }

      // EYES - Needs to follow cursor accurately and FAST
      if (leftEyeRef.current && rightEyeRef.current) {
        // Fast tracking 0.25 vs 0.1
        tracked.current.eyes.y += (eyeTargetY - tracked.current.eyes.y) * 0.25;
        tracked.current.eyes.x += (eyeTargetX - tracked.current.eyes.x) * 0.25;

        leftEyeRef.current.rotation.y = initRots.current.lEye.y + tracked.current.eyes.y;
        leftEyeRef.current.rotation.x = initRots.current.lEye.x + tracked.current.eyes.x;

        rightEyeRef.current.rotation.y = initRots.current.rEye.y + tracked.current.eyes.y;
        rightEyeRef.current.rotation.x = initRots.current.rEye.x + tracked.current.eyes.x;
      }
    }
  });

  return (
    // Shifted position X left slightly to balance the increased scale
    <group ref={group} dispose={null} scale={2.16} position={[-0.4, baseY, 0]}>
      {/* Visual Cyan Rim Light for immediate grounding */}
      <pointLight color="#00e5ff" intensity={4} distance={5} position={[-2, 2, -2]} />
      <pointLight color="#00e5ff" intensity={2} distance={3} position={[2, -1, 1]} />
      
      {/* Base rotation correction */}
      <group rotation={[0, baseRotationY, 0]}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

useGLTF.preload('/models/character.glb');
