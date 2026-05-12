import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Float, useGLTF } from '@react-three/drei';
import { EffectComposer, Bloom, DepthOfField, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

// --- Materiais Reutilizáveis Fotorrealistas ---
const soilMaterial = new THREE.MeshPhysicalMaterial({ color: '#3e2723', roughness: 1, clearcoat: 0.1 });
const richSoilMaterial = new THREE.MeshPhysicalMaterial({ color: '#2b1b17', roughness: 0.9, clearcoat: 0.2 });
const potMaterial = new THREE.MeshPhysicalMaterial({ color: '#c55a11', roughness: 0.8, clearcoat: 0.3, metalness: 0.1 });
const metalMaterial = new THREE.MeshPhysicalMaterial({ color: '#a0a0a0', roughness: 0.2, metalness: 0.9, clearcoat: 1 });
const woodMaterial = new THREE.MeshPhysicalMaterial({ color: '#8b5a2b', roughness: 0.9, clearcoat: 0.1 });
const waterMaterial = new THREE.MeshPhysicalMaterial({ 
  color: '#81d4fa', transmission: 1, ior: 1.33, opacity: 1, thickness: 0.5, roughness: 0, clearcoat: 1 
});
const leafMaterial = new THREE.MeshPhysicalMaterial({ 
  color: '#4caf50', roughness: 0.4, clearcoat: 0.3, transmission: 0.3, thickness: 0.1 
});
const coreLeafMaterial = new THREE.MeshPhysicalMaterial({ 
  color: '#8bc34a', roughness: 0.3, clearcoat: 0.5, transmission: 0.4, thickness: 0.1 
});

// --- Passo 1: A Terra (Compostagem) ---
const Step1Earth = () => {
  const spoonRef = useRef<THREE.Group>(null);
  const dirtBlobRef = useRef<THREE.Mesh>(null);
  const dirtInstanced = useRef<THREE.InstancedMesh>(null);
  
  const dirtData = useMemo(() => Array.from({ length: 60 }).map(() => {
    const fallDelay = Math.random() * 0.2;
    const tFall = 0.3 + fallDelay;
    const spoonX = Math.sin(tFall * Math.PI * 2) * 1.5 - 1;
    const spoonY = Math.max(0, Math.sin(tFall * Math.PI * 2)) * 1.5 + 0.5;
    return {
      tFall,
      startX: spoonX + 0.3,
      startY: spoonY + 0.1,
      vx: (Math.random() - 0.5) * 1.0,
      vz: (Math.random() - 0.5) * 1.0,
      groundY: 1.0 + (Math.random() - 0.5) * 0.2,
      scale: Math.random() * 0.6 + 0.4
    };
  }), []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const t = (state.clock.elapsedTime * 0.5) % 1;
    
    // Spoon Animation
    if (spoonRef.current && dirtBlobRef.current) {
      const x = Math.sin(t * Math.PI * 2) * 1.5;
      const y = Math.max(0, Math.sin(t * Math.PI * 2)) * 1.5 + 0.5;
      spoonRef.current.position.set(x - 1, y, 0);
      let tilt = 0;
      if (t > 0.3 && t < 0.7) {
        tilt = (t - 0.3) * 5;
        if (tilt > Math.PI / 2) tilt = Math.PI / 2;
      }
      spoonRef.current.rotation.z = -tilt + 0.2;

      // Inside-spoon dirt blob shrinking
      if (t > 0.1 && t < 0.5) {
        dirtBlobRef.current.visible = true;
        const shrink = Math.max(0, 1 - (t - 0.3) * 6);
        dirtBlobRef.current.scale.setScalar(Math.min(1, shrink));
      } else {
        dirtBlobRef.current.visible = false;
      }
    }

    // Dirt Particles Physics
    if (dirtInstanced.current) {
      for (let i = 0; i < 60; i++) {
        const d = dirtData[i];
        if (t < d.tFall || t > 0.95) {
           dummy.scale.setScalar(0);
        } else {
           const dt = (t - d.tFall) * 3;
           let py = d.startY - 0.5 * 10 * dt * dt;
           let px = d.startX + d.vx * dt;
           let pz = d.vz * dt;
           
           if (py < d.groundY) {
             py = d.groundY; // Accumulate on ground
             const hitTime = Math.sqrt((d.startY - d.groundY) * 2 / 10);
             px = d.startX + d.vx * hitTime;
             pz = d.vz * hitTime;
           }
           
           dummy.position.set(px, py, pz);
           
           // Fade out at end of cycle
           if (t > 0.8) {
             dummy.scale.setScalar(d.scale * Math.max(0, 1 - (t - 0.8) * 6));
           } else {
             dummy.scale.setScalar(d.scale);
             dummy.rotation.set(px * 10, py * 10, pz * 10);
           }
        }
        dummy.updateMatrix();
        dirtInstanced.current.setMatrixAt(i, dummy.matrix);
      }
      dirtInstanced.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group position={[0, -1, 0]}>
      <mesh position={[1, 0.5, 0]} castShadow receiveShadow material={potMaterial}>
        <cylinderGeometry args={[0.8, 0.6, 1, 64]} />
      </mesh>
      
      <group ref={spoonRef}>
        <mesh position={[-0.8, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow material={woodMaterial}>
          <cylinderGeometry args={[0.08, 0.08, 0.8, 32]} />
        </mesh>
        <mesh position={[0, 0, 0]} rotation={[0, 0, -0.2]} castShadow material={metalMaterial}>
          <boxGeometry args={[0.8, 0.05, 0.4]} />
        </mesh>
        <mesh ref={dirtBlobRef} position={[0.2, 0.2, 0]} castShadow material={richSoilMaterial}>
          <sphereGeometry args={[0.25, 32, 32]} scale={[1, 0.6, 0.8] as any} />
        </mesh>
      </group>
      
      {/* Monte de terra de onde ele tira */}
      <mesh position={[-1.5, 0.2, 0]} castShadow receiveShadow material={richSoilMaterial}>
        <sphereGeometry args={[0.8, 64, 64]} scale={[1, 0.5, 1] as any}/>
      </mesh>

      {/* Partículas de Terra Caindo */}
      <instancedMesh ref={dirtInstanced} args={[undefined, undefined, 60]} castShadow receiveShadow material={richSoilMaterial}>
         <dodecahedronGeometry args={[0.08, 0]} />
      </instancedMesh>
    </group>
  );
};

// --- Passo 2: O Plantio (Sementes e Mudas) ---
const Step2Planting = () => {
  const seedRef = useRef<THREE.Mesh>(null);
  const soilAvalancheRef = useRef<THREE.InstancedMesh>(null);
  
  const dirtData = useMemo(() => Array.from({ length: 80 }).map((_, i) => {
    const isLeft = i % 2 === 0;
    const startX = isLeft ? -0.6 - Math.random() * 0.2 : 0.6 + Math.random() * 0.2;
    const tStart = 0.3 + Math.random() * 0.15;
    return {
      tStart,
      startX,
      startY: 1.1 + Math.random() * 0.2,
      startZ: (Math.random() - 0.5) * 0.8,
      targetX: (Math.random() - 0.5) * 0.3, // desliza pro centro
      groundY: 1.05 + Math.random() * 0.15,
      scale: Math.random() * 0.7 + 0.3
    };
  }), []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const t = (state.clock.elapsedTime * 0.4) % 1;
    
    // Seed falling
    if (seedRef.current) {
      if (t < 0.3) {
        seedRef.current.position.y = 2.5 - (t * 5);
      } else {
        seedRef.current.position.y = 1.0;
      }
      seedRef.current.visible = t < 0.8;
    }

    // Soil Avalance (Cascading particles)
    if (soilAvalancheRef.current) {
      for (let i = 0; i < 80; i++) {
        const d = dirtData[i];
        if (t < d.tStart) {
          dummy.position.set(d.startX, d.startY, d.startZ);
          dummy.scale.setScalar(d.scale);
        } else if (t < 0.85) {
          const progress = Math.min(1, (t - d.tStart) * 3);
          // Curve: slides towards targetX, hops up slightly then down
          const px = d.startX + (d.targetX - d.startX) * (1 - Math.pow(1 - progress, 2));
          const py = d.startY + Math.sin(progress * Math.PI) * 0.15 - progress * (d.startY - d.groundY);
          
          dummy.position.set(px, Math.max(d.groundY, py), d.startZ);
          dummy.rotation.set(px * 10, py * 10, 0);
          dummy.scale.setScalar(d.scale);
        } else {
          // Fade cycle
          dummy.scale.setScalar(d.scale * Math.max(0, 1 - (t - 0.85) * 6));
        }
        dummy.updateMatrix();
        soilAvalancheRef.current.setMatrixAt(i, dummy.matrix);
      }
      soilAvalancheRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group position={[0, -1, 0]}>
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow material={potMaterial}>
        <cylinderGeometry args={[0.8, 0.6, 1, 64]} />
      </mesh>
      <mesh position={[0, 0.95, 0]} receiveShadow material={soilMaterial}>
        <cylinderGeometry args={[0.78, 0.78, 0.1, 64]} />
      </mesh>

      <mesh ref={seedRef} position={[0, 2.5, 0]} castShadow>
         <sphereGeometry args={[0.08, 32, 32]} scale={[1, 0.6, 1] as any}/>
         <meshPhysicalMaterial color="#ffb300" roughness={0.2} clearcoat={0.5} />
      </mesh>

      <instancedMesh ref={soilAvalancheRef} args={[undefined, undefined, 80]} castShadow receiveShadow material={richSoilMaterial}>
         <dodecahedronGeometry args={[0.08, 0]} />
      </instancedMesh>
    </group>
  );
};

// --- Passo 3: O Cuidado (Cobertura e Água) ---
const CareWatering = () => {
  const waterDropsRef = useRef<THREE.InstancedMesh>(null);
  const dropsCount = 80;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const dropData = useMemo(() => Array.from({ length: dropsCount }).map(() => ({
    vx: -0.6 + (Math.random() - 0.5) * 0.3, // arremesso do bico
    vz: (Math.random() - 0.5) * 0.4,
    delay: Math.random() // loop contínuo
  })), []);

  useFrame((state) => {
    if (waterDropsRef.current) {
      const time = state.clock.elapsedTime * 1.5;
      for (let i = 0; i < dropsCount; i++) {
        const d = dropData[i];
        const t = (time + d.delay) % 1;
        
        // Bico do regador fixo nas coords
        const startX = 0.8;
        const startY = 1.5;
        
        // Física balística realística
        const px = startX + d.vx * (t * 2);
        const pz = d.vz * (t * 2);
        const py = startY - 0.5 * 12 * (t * 2) * (t * 2); 
        
        if (py < 0.45) {
          // Hit the ground -> splash and fade
          dummy.scale.setScalar(0);
        } else {
          dummy.scale.set(0.6, 2.5, 0.6); // Gotas alongadas no ar
          dummy.position.set(px, py, pz);
          dummy.lookAt(px + d.vx, py - 12 * (t * 2), pz + d.vz); // Segue a velocidade angular
        }
        
        dummy.updateMatrix();
        waterDropsRef.current.setMatrixAt(i, dummy.matrix);
      }
      waterDropsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group position={[0, -0.5, 0]}>
      <mesh position={[0, 0, 0]} castShadow receiveShadow material={potMaterial}>
         <cylinderGeometry args={[1, 0.8, 0.8, 64]} />
      </mesh>
      <mesh position={[0, 0.41, 0]} receiveShadow>
         <cylinderGeometry args={[0.96, 0.96, 0.05, 64]} />
         <meshPhysicalMaterial color="#e6c229" roughness={0.9} clearcoat={0} />
      </mesh>
      
      <Float speed={2.5} rotationIntensity={0.5} floatIntensity={0.8} position={[1.4, 1.8, 0]} rotation={[0, 0, 0.5]}>
        <group castShadow>
          <mesh position={[0, 0, 0]} castShadow>
             <cylinderGeometry args={[0.4, 0.4, 0.6, 32]} />
             <meshPhysicalMaterial color="#29b6f6" roughness={0.2} metalness={0.1} clearcoat={1} />
          </mesh>
          <mesh position={[-0.5, -0.2, 0]} rotation={[0, 0, 1.2]} castShadow>
             <cylinderGeometry args={[0.04, 0.06, 0.6, 16]} />
             <meshPhysicalMaterial color="#81d4fa" roughness={0.1} metalness={0.8} clearcoat={1} />
          </mesh>
        </group>
      </Float>

      <instancedMesh ref={waterDropsRef} args={[undefined, undefined, dropsCount]} castShadow material={waterMaterial}>
        <sphereGeometry args={[0.02, 16, 16]} />
      </instancedMesh>
    </group>
  );
};

// --- Passo 4: A Colheita (Sem Matar) ---
const Step4Harvest = () => {
  const harvestInstanced = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const leafData = useMemo(() => Array.from({ length: 6 }).map((_, i) => {
    const angle = (i / 6) * Math.PI * 2 + 0.5;
    return {
      angle,
      tx: Math.cos(angle) * 3 + (Math.random() - 0.5), // voa para os lados
      ty: 2.0 + Math.random(), // sobe inicialmente
      tz: Math.sin(angle) * 3 + (Math.random() - 0.5),
      rx: Math.random() * Math.PI * 2,
      ry: Math.random() * Math.PI * 2,
      rz: Math.random() * Math.PI * 2,
    };
  }), []);

  useFrame((state) => {
    const time = (state.clock.elapsedTime * 0.4) % 1;
    if (harvestInstanced.current) {
      for (let i = 0; i < 6; i++) {
        const d = leafData[i];
        
        // Posição conectada a planta central
        const startX = Math.cos(d.angle) * 0.4;
        const startY = 0.2;
        const startZ = Math.sin(d.angle) * 0.4;
        const sRotX = 1.2;
        const sRotY = -d.angle + Math.PI/2;
        const sRotZ = 0;

        if (time < 0.2) {
           // Paradinhas na planta mãe
           dummy.position.set(startX, startY, startZ);
           dummy.rotation.set(sRotX, sRotY, sRotZ);
           dummy.scale.setScalar(1);
        } else if (time < 0.9) {
           const progress = (time - 0.2) / 0.7;
           // Ease out turbulento (simulando vento e queda)
           const e = 1 - Math.pow(1 - progress, 2);
           dummy.position.set(
             startX + (d.tx - startX) * e,
             startY + (d.ty - startY) * e - (progress * progress * 2.5), // sobe e depois cai pesado
             startZ + (d.tz - startZ) * e
           );
           dummy.rotation.set(
             sRotX + d.rx * progress,
             sRotY + d.ry * progress,
             sRotZ + d.rz * progress
           );
           dummy.scale.setScalar(1 - progress * 0.4); // encolhe levemente ao longe
        } else {
           dummy.scale.setScalar(0);
        }
        
        dummy.updateMatrix();
        harvestInstanced.current.setMatrixAt(i, dummy.matrix);
      }
      harvestInstanced.current.instanceMatrix.needsUpdate = true;
    }
  });

  const coreLeaves = useMemo(() => Array.from({ length: 6 }).map((_, i) => {
    const angle = (i / 6) * Math.PI * 2;
    return (
      <mesh key={`core-${i}`} position={[Math.cos(angle) * 0.25, 0.4, Math.sin(angle) * 0.25]} rotation={[0.8, -angle + Math.PI/2, 0]} castShadow receiveShadow material={coreLeafMaterial}>
        <sphereGeometry args={[0.3, 32, 32]} scale={[1, 0.05, 2.5] as any} />
      </mesh>
    );
  }), []);

  return (
    <group position={[0, -0.8, 0]}>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow material={potMaterial}>
        <cylinderGeometry args={[1.2, 1, 0.6, 64]} />
      </mesh>
      
      <group position={[0, 0.6, 0]}>
        <mesh position={[0, 0.3, 0]} castShadow receiveShadow material={coreLeafMaterial}>
          <cylinderGeometry args={[0.1, 0.15, 0.5, 32]} />
        </mesh>
        {coreLeaves}
      </group>

      {/* Instâncias simulando as folhas colhidas se despedaçando/voando */}
      <instancedMesh ref={harvestInstanced} args={[undefined, undefined, 6]} castShadow receiveShadow material={leafMaterial}>
        <sphereGeometry args={[0.4, 32, 32]} scale={[1, 0.05, 2.5] as any} />
      </instancedMesh>
    </group>
  );
};

export const PlantingCycle3D: React.FC<{ step: number }> = ({ step }) => {
  return (
    <div className="w-full h-full min-h-[300px] border-4 border-ink relative bg-neutral-900 cursor-move rounded-xl overflow-hidden shadow-[8px_8px_0px_rgba(0,0,0,1)]">
      <Canvas shadows camera={{ position: [0, 2.5, 6], fov: 45 }}>
        <color attach="background" args={['#1a1a1a']} />
        
        <ambientLight intensity={0.8} />
        <directionalLight 
          position={[5, 10, 5]} 
          intensity={2.5} 
          castShadow 
          shadow-mapSize-width={2048} 
          shadow-mapSize-height={2048} 
          shadow-bias={-0.0001}
        />
        <pointLight position={[-5, 5, -5]} intensity={1} color="#aaddff" />
        
        {step === 1 && <Step1Earth />}
        {step === 2 && <Step2Planting />}
        {step === 3 && <CareWatering />}
        {step === 4 && <Step4Harvest />}
        
        <ContactShadows position={[0, -1.2, 0]} opacity={0.8} scale={15} blur={1.5} far={4} color="#000000" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={step === 3} autoRotateSpeed={1} maxPolarAngle={Math.PI / 2 + 0.1} />
        <Environment preset="forest" background blur={0.8} />
        
        {/* Efeitos de Pós-Processamento para Fotorealismo */}
        <EffectComposer>
          <Bloom luminanceThreshold={1} mipmapBlur intensity={0.5} />
          <DepthOfField focusDistance={0.02} focalLength={0.4} bokehScale={2} height={480} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Canvas>
      <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 text-white px-3 py-1 text-xs font-black uppercase rounded-full shadow-lg">
        Arraste para girar 360º
      </div>
    </div>
  );
};
