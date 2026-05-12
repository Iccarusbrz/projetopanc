import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float, Stars, Sparkles, PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { Planta } from './HortaVirtualPlanta';

// Materials
const soilMaterial = new THREE.MeshPhysicalMaterial({ color: '#3e2723', roughness: 1, clearcoat: 0.1 });
const leafMaterial = new THREE.MeshPhysicalMaterial({ color: '#4caf50', roughness: 0.4, clearcoat: 0.3, transmission: 0.3, thickness: 0.1 });
const stalkMaterial = new THREE.MeshPhysicalMaterial({ color: '#8bc34a', roughness: 0.7 });
const waterMaterial = new THREE.MeshPhysicalMaterial({ color: '#2196f3', transmission: 1, ior: 1.33, opacity: 0.6, transparent: true });

// Individual Plant 3D Model
const Plant3D = ({ planta, position, onRegar }: { planta: Planta; position: [number, number, number]; onRegar: (id: number) => void }) => {
  const groupRef = useRef<THREE.Group>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isWatering, setIsWatering] = useState(false);

  // Growth calculation (0 to 1)
  const hoje = new Date();
  hoje.setHours(0,0,0,0);
  const plantio = new Date(planta.dataPlantio + 'T00:00:00');
  const diasPlantio = Math.floor(Math.abs(hoje.getTime() - plantio.getTime()) / (1000 * 60 * 60 * 24));
  const growth = Math.min(1, diasPlantio / 30);
  
  const ultimaRega = planta.dataUltimaRega ? new Date(planta.dataUltimaRega + 'T00:00:00') : plantio;
  const diasDesdeRega = Math.floor(Math.abs(hoje.getTime() - ultimaRega.getTime()) / (1000 * 60 * 60 * 24));
  const frequenciaRega = typeof planta.frequenciaRega === 'string' ? parseInt(planta.frequenciaRega) || 1 : planta.frequenciaRega || 1;
  const isThirsty = diasDesdeRega >= frequenciaRega;

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle sway
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime + position[0]) * 0.05;
      if (isThirsty && !isWatering) {
        // Droop if thirsty
        groupRef.current.rotation.x = 0.2 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
      } else {
        groupRef.current.rotation.x = 0;
      }
    }
  });

  const handlePointerDown = (e: any) => {
    e.stopPropagation();
    if (!isWatering && isThirsty) {
      setIsWatering(true);
      setTimeout(() => {
        setIsWatering(false);
        onRegar(planta.id);
      }, 1000);
    }
  };

  return (
    <group 
      ref={groupRef} 
      position={position} 
      onPointerOver={() => setIsHovered(true)} 
      onPointerOut={() => setIsHovered(false)}
      onPointerDown={handlePointerDown}
    >
      {/* Soil Mound */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <cylinderGeometry args={[0.4, 0.5, 0.1, 16]} />
        <meshPhysicalMaterial color={isThirsty ? '#5d4037' : '#2b1b17'} roughness={1} />
      </mesh>

      {/* Synergic Glow */}
      {planta.sinergiaAtiva && (
        <Sparkles count={10} scale={1} size={2} speed={0.5} color="#ffd700" />
      )}

      {/* Watering Effect */}
      {isWatering && (
        <Sparkles count={20} scale={0.5} size={3} speed={2} color="#4fc3f7" position={[0, 1, 0]} />
      )}

      {/* Plant Geometry based on growth */}
      <group scale={0.2 + growth * 0.8}>
        {growth < 0.2 ? (
          // Seedling
          <mesh position={[0, 0.1, 0]} castShadow material={stalkMaterial}>
            <sphereGeometry args={[0.05, 16, 16]} scale={[1, 2, 1] as any} />
          </mesh>
        ) : (
          // Grown Plant
          <group>
            <mesh position={[0, 0.4, 0]} castShadow material={stalkMaterial}>
              <cylinderGeometry args={[0.02, 0.05, 0.8, 8]} />
            </mesh>
            {/* Leaves */}
            {[0, 1, 2, 3].map((i) => (
              <mesh 
                key={i} 
                position={[0, 0.3 + i * 0.15, 0]} 
                rotation={[0.5, (i * Math.PI) / 2, 0]} 
                castShadow 
                material={leafMaterial}
              >
                <sphereGeometry args={[0.2, 16, 16]} scale={[1, 0.1, 2] as any} />
              </mesh>
            ))}
          </group>
        )}
      </group>

      {/* Label for name on hover */}
      {isHovered && (
        <mesh position={[0, 1.2, 0]}>
          <planeGeometry args={[0.8, 0.3]} />
          <meshBasicMaterial color="black" transparent opacity={0.8} />
          {/* Note: Real text in R3F usually needs Troika or similar, but for simplicity we'll use a tooltip approach in the parent or a simple box */}
        </mesh>
      )}
    </group>
  );
};

export const Horta3D = ({ plantas, onRegar }: { plantas: Planta[]; onRegar: (id: number) => void }) => {
  const gridCount = Math.ceil(Math.sqrt(Math.max(1, plantas.length)));
  const spacing = 2;

  // Day/Night based on hour
  const hour = new Date().getHours();
  const isNight = hour < 6 || hour > 18;

  return (
    <div className="w-full h-[600px] bg-slate-900 border-4 border-ink shadow-[12px_12px_0px_rgba(0,0,0,1)] relative overflow-hidden rounded-xl">
      <Canvas shadows camera={{ position: [5, 5, 5], fov: 40 }}>
        <PerspectiveCamera makeDefault position={[6, 6, 6]} />
        <color attach="background" args={[isNight ? '#020617' : '#0f172a']} />
        
        {/* Lights */}
        <ambientLight intensity={isNight ? 0.2 : 0.5} />
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={isNight ? 0.5 : 1.5} 
          castShadow 
          shadow-mapSize={[2048, 2048]}
          color={isNight ? '#1e293b' : '#fff4e0'}
        />
        <pointLight position={[-5, 5, -5]} intensity={0.5} color="#38bdf8" />

        {/* Ground / Canteiro */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
          <planeGeometry args={[15, 15]} />
          <meshPhysicalMaterial 
            color="#1a0f0e" 
            roughness={1} 
            metalness={0} 
          />
        </mesh>

        {/* Plants Grid */}
        <group position={[-(gridCount * spacing) / 4, 0, -(gridCount * spacing) / 4]}>
          {plantas.map((planta, idx) => {
            const row = Math.floor(idx / gridCount);
            const col = idx % gridCount;
            return (
              <Plant3D 
                key={planta.id} 
                planta={planta} 
                position={[col * spacing, 0, row * spacing]} 
                onRegar={onRegar} 
              />
            );
          })}
        </group>

        {/* Atmosphere */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        {isNight && <Sparkles count={50} scale={10} size={2} speed={0.3} color="#fff" />}
        {!isNight && <Sparkles count={30} scale={10} size={1} speed={0.2} color="#fbbf24" />}

        <ContactShadows position={[0, -0.1, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
        <OrbitControls 
          enablePan={false} 
          maxPolarAngle={Math.PI / 2 - 0.1} 
          minDistance={3} 
          maxDistance={15} 
        />
        <Environment preset={isNight ? "night" : "park"} />

        <EffectComposer>
          <Bloom luminanceThreshold={1} intensity={0.4} mipmapBlur />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Canvas>

      <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
        <div className="bg-ink/80 backdrop-blur-md border-2 border-neon-green p-3 text-white inline-block shadow-[4px_4px_0px_rgba(34,197,94,1)]">
           <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Simulador de Quintal 3D</p>
           <h4 className="text-sm font-black uppercase">Toque nas plantas com sede para regar</h4>
        </div>
      </div>
      
      <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 text-white px-3 py-1 text-[10px] font-black uppercase rounded-full shadow-lg pointer-events-none">
        Orbitando: {isNight ? "Noite no Quintal" : "Sol de Sorocaba"}
      </div>
    </div>
  );
};
