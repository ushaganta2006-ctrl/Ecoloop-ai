'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Rotating Earth Sphere Component
 */
function EarthSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Rotate the earth slowly
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1;
    }
  });
  
  return (
    <Sphere ref={meshRef} args={[2.5, 64, 64]} position={[0, 0, 0]}>
      <MeshDistortMaterial
        color="#10B981"
        attach="material"
        distort={0.3}
        speed={1.5}
        roughness={0.4}
        metalness={0.8}
      />
    </Sphere>
  );
}

/**
 * Orbiting Recycle Symbol Component
 */
function RecycleSymbol({ position, speed = 1 }: { position: [number, number, number]; speed?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.getElapsedTime() * speed;
      ref.current.position.x = Math.cos(time) * 4;
      ref.current.position.z = Math.sin(time) * 4;
      ref.current.rotation.y += 0.02;
    }
  });
  
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={ref} position={position}>
        <torusGeometry args={[0.3, 0.1, 16, 32]} />
        <meshStandardMaterial color="#34D399" emissive="#10B981" emissiveIntensity={0.5} />
      </mesh>
    </Float>
  );
}

/**
 * Energy Icon Component (Wind Turbine/Solar Panel representation)
 */
function EnergyIcon({ position, type = 'wind' }: { position: [number, number, number]; type?: 'wind' | 'solar' }) {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current && type === 'wind') {
      ref.current.rotation.z += 0.05;
    }
  });
  
  const color = type === 'wind' ? '#3B82F6' : '#F59E0B';
  
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={ref} position={position}>
        <boxGeometry args={[0.4, 0.4, 0.1]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
      </mesh>
    </Float>
  );
}

/**
 * Particle System for Eco Elements
 */
function Particles() {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 100; i++) {
      const x = (Math.random() - 0.5) * 15;
      const y = (Math.random() - 0.5) * 15;
      const z = (Math.random() - 0.5) * 15;
      temp.push(x, y, z);
    }
    return new Float32Array(temp);
  }, []);
  
  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.001;
    }
  });
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#10B981"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

/**
 * 3D Scene Component
 */
function Scene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#10B981" />
      
      {/* Main Earth */}
      <EarthSphere />
      
      {/* Orbiting Recycle Symbols */}
      <RecycleSymbol position={[4, 0, 0]} speed={0.5} />
      <RecycleSymbol position={[-4, 0, 0]} speed={0.7} />
      <RecycleSymbol position={[0, 4, 0]} speed={0.6} />
      
      {/* Energy Icons */}
      <EnergyIcon position={[3, 2, 2]} type="wind" />
      <EnergyIcon position={[-3, -2, 2]} type="solar" />
      <EnergyIcon position={[2, -3, -2]} type="wind" />
      <EnergyIcon position={[-2, 3, -2]} type="solar" />
      
      {/* Particles */}
      <Particles />
      
      {/* Controls */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />
    </>
  );
}

export interface Earth3DProps {
  className?: string;
}

/**
 * Earth 3D Component
 * Stunning 3D Earth visualization with orbiting elements
 */
export function Earth3D({ className = '' }: Earth3DProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Scene />
      </Canvas>
    </div>
  );
}

// Made with Bob