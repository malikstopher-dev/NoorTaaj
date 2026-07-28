'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial, Environment, Sparkles, Text3D, Center, OrbitControls, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function DessertSculpture() {
  const meshRef = useRef<THREE.Mesh>(null!)
  const groupRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.15
    }
    if (meshRef.current) {
      meshRef.current.material.emissiveIntensity = 0.1 + Math.sin(t * 0.3) * 0.05
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      <mesh ref={meshRef} position={[0, 0.8, 0]}>
        <torusKnotGeometry args={[0.8, 0.3, 128, 16]} />
        <MeshTransmissionMaterial
          backside
          thickness={0.8}
          roughness={0.05}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          transmission={0.95}
          ior={1.5}
          color="#d4a017"
          emissive="#d4a017"
          emissiveIntensity={0.15}
        />
      </mesh>

      <mesh position={[0, -0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.2, 1.5, 64]} />
        <meshPhysicalMaterial
          color="#b8860b"
          metalness={0.8}
          roughness={0.2}
          emissive="#d4a017"
          emissiveIntensity={0.05}
        />
      </mesh>

      {Array.from({ length: 8 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i / 8) * Math.PI * 2) * 1.1,
            -0.1,
            Math.sin((i / 8) * Math.PI * 2) * 1.1,
          ]}
          rotation={[0, (i / 8) * Math.PI * 2, Math.PI / 4]}
        >
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshPhysicalMaterial
            color="#d4a017"
            emissive="#f3d98a"
            emissiveIntensity={0.5}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      ))}
    </group>
  )
}

function FloatingOrnaments() {
  const count = 30
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5 - 2
    }
    return pos
  }, [])

  const ref = useRef<THREE.Points>(null!)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (ref.current) {
      ref.current.rotation.y = t * 0.02
      ref.current.material.opacity = 0.3 + Math.sin(t * 0.5) * 0.1
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#d4a017"
        transparent
        opacity={0.3}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

function AmbientLighting() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#d4a017" />
      <pointLight position={[-5, -3, 2]} intensity={0.3} color="#f3d98a" />
      <spotLight
        position={[0, 5, 3]}
        angle={0.5}
        penumbra={0.8}
        intensity={0.8}
        color="#d4a017"
        castShadow
      />
      <pointLight position={[2, -2, 5]} intensity={0.2} color="#ffffff" />
      <hemisphereLight intensity={0.3} color="#f3d98a" groundColor="#0d0d0d" />
    </>
  )
}

function BackgroundParticles() {
  const count = 200
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 20
    }
    return pos
  }, [])

  const ref = useRef<THREE.Points>(null!)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (ref.current) {
      ref.current.rotation.y = t * 0.005
      const positions = ref.current.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += Math.sin(t + i) * 0.0005
      }
      ref.current.geometry.attributes.position.needsUpdate = true
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#d4a017"
        transparent
        opacity={0.15}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <BackgroundParticles />
        <AmbientLighting />
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
          <DessertSculpture />
        </Float>
        <FloatingOrnaments />
        <Sparkles
          count={50}
          scale={6}
          size={0.5}
          speed={0.3}
          noise={0.1}
          color="#d4a017"
          opacity={0.3}
        />
        <Environment preset="night" />
      </Canvas>
    </div>
  )
}
