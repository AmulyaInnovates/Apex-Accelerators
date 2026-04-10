"use client";

import { Suspense, useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { OBJLoader } from "three-stdlib";
import {
  Group,
  Mesh,
  MeshStandardMaterial,
  Color,
  Box3,
  Vector3,
  Object3D,
} from "three";

/* ── dark metallic green and black material matching the car image ──────────────── */
function CarMesh() {
  const groupRef = useRef<Group>(null!);
  const obj = useLoader(OBJLoader as any, "/models/car-model.obj") as Group;

  /* apply specific materials based on part names */
  useMemo(() => {
    const bodyMat = new MeshStandardMaterial({
      color: new Color("#aaaaaa"),      // silver for main body
      metalness: 0.9,
      roughness: 0.3,
    });

    const wheelMat = new MeshStandardMaterial({
      color: new Color("#111111"),      // black
      metalness: 0.2,
      roughness: 0.8,
    });

    const greenMat = new MeshStandardMaterial({
      color: new Color("#1c4220"),      // dark green for wing/accents
      metalness: 0.8,
      roughness: 0.25,
      emissive: new Color("#09170a"),
      emissiveIntensity: 0.1,
    });

    obj.traverse((child: Object3D) => {
      if ((child as Mesh).isMesh) {
        const mesh = child as Mesh;
        const name = child.name.toLowerCase();
        
        // Decide material based on name
        if (name.includes("wheel")) {
          mesh.material = wheelMat;
        } else if (name.includes("body19") || name.includes("body20")) {
          // just guessing these might be spoilers or wings
          mesh.material = greenMat;
        } else {
          mesh.material = bodyMat; // Main body
        }
        
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });

    /* centre the model */
    const box = new Box3().setFromObject(obj);
    const center = box.getCenter(new Vector3());
    obj.position.sub(center);
    // slightly adjust Y so it rests nicely on the ground
    obj.position.y += 0.2;
  }, [obj]);

  /* slow auto-rotate */
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.35;
    }
  });

  return (
    <group ref={groupRef} scale={0.55}>
      <primitive object={obj} />
    </group>
  );
}

/* ── loading spinner ─────────────────── */
function Loader() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-glow/30 border-t-green" />
      <span className="font-mono text-[10px] tracking-[0.3em] text-glow/70">
        LOADING MODEL
      </span>
    </div>
  );
}

/* ── exported component ──────────────────────────────────────────── */
export function CarModel3D() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isMobile) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-lane/10 bg-carbon/80 shadow-[0_0_60px_rgba(28,66,32,0.15)] flex items-center justify-center">
        {/* corner accents */}
        <div className="absolute left-3 top-3 h-6 w-px bg-green/40" />
        <div className="absolute left-3 top-3 h-px w-6 bg-green/40" />
        <div className="absolute bottom-3 right-3 h-6 w-px bg-green/40" />
        <div className="absolute bottom-3 right-3 h-px w-6 bg-green/40" />
        
        <div className="text-center p-4 border border-green/20 rounded bg-carbon/50">
          <span className="block font-mono text-[10px] tracking-[0.2em] text-green/70 mb-2">
            3D MODEL DISABLED
          </span>
          <span className="block font-mono text-[8px] tracking-[0.1em] text-highlight/50">
            For better performance on mobile devices.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-lane/10 bg-[#0a120b] shadow-[0_0_60px_rgba(28,66,32,0.15)]">
      {/* corner accents */}
      <div className="absolute left-3 top-3 h-6 w-px bg-green/40" />
      <div className="absolute left-3 top-3 h-px w-6 bg-green/40" />
      <div className="absolute bottom-3 right-3 h-6 w-px bg-green/40" />
      <div className="absolute bottom-3 right-3 h-px w-6 bg-green/40" />

      {/* HUD label */}
      <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
        <span className="relative h-2 w-2 rounded-full bg-green">
          <span className="absolute inset-0 animate-ping rounded-full bg-green/50" />
        </span>
        <span className="font-mono text-[9px] tracking-[0.28em] text-green/80">
          3D INTERACTIVE
        </span>
      </div>

      <div className="absolute bottom-4 right-4 z-10 font-mono text-[9px] tracking-[0.22em] text-highlight/30">
        DRAG TO ROTATE · SCROLL TO ZOOM
      </div>

      <Suspense fallback={<Loader />}>
        <Canvas
          shadows
          camera={{ position: [5, 3, 7], fov: 45 }}
          gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
          dpr={[1, 1.5]}
          performance={{ min: 0.5 }}
        >
          {/* Studio atmosphere */}
          <color attach="background" args={["#0a140d"]} />
          <fog attach="fog" args={["#0a140d", 8, 25]} />

          {/* lighting setup for dark metallic look */}
          <ambientLight intensity={0.4} color="#ffffff" />
          <directionalLight
            position={[5, 10, 5]}
            intensity={1.5}
            color="#e3f0e5"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-near={0.5}
            shadow-camera-far={25}
            shadow-camera-left={-5}
            shadow-camera-right={5}
            shadow-camera-top={5}
            shadow-camera-bottom={-5}
            shadow-bias={-0.0001}
          />
          <spotLight
            position={[-8, 4, -5]}
            intensity={2}
            color="#46a357"
            angle={0.6}
            penumbra={1}
            castShadow
          />
          <pointLight position={[0, -1, 4]} intensity={0.5} color="#ffffff" />

          {/* Textured studio ground reflection plane */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.8, 0]} receiveShadow>
            <planeGeometry args={[100, 100]} />
            {/* @ts-ignore */}
            <meshStandardMaterial
              color="#0f1e14"
              metalness={0.5}
              roughness={0.8}
            />
          </mesh>
          
          <ContactShadows position={[0, -1.79, 0]} opacity={0.6} scale={10} blur={2} far={4} />

          <CarMesh />

          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={4}
            maxDistance={15}
            autoRotate={false}
            maxPolarAngle={Math.PI / 2 - 0.05} // don't go below ground
          />

          <Environment preset="city" />
        </Canvas>
      </Suspense>
    </div>
  );
}
