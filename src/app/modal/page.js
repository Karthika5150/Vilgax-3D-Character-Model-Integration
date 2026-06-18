"use client";

import React, { useRef, useState, useEffect } from "react";

import { Canvas, useFrame } from "@react-three/fiber";

import { useGLTF, useAnimations, OrbitControls } from "@react-three/drei";

function SwampFireModel({ attackRef }) {
  const modelRef = useRef();

  const { scene, animations } = useGLTF("/models/onepiece/vilgax.glb");

  const { actions, names } = useAnimations(animations || [], modelRef);

  useEffect(() => {
    if (!actions) return;

    actions.stand3?.reset().play();
  }, [actions]);

  useEffect(() => {
    if (!actions) return;

    attackRef.current = (items) => {
      if (items === "melee1") {
        actions.stand3.stop();

        actions.melee1?.reset().play();

        setTimeout(() => {
          actions.melee1?.stop();
          actions.stand3?.reset().play();
        }, 5000);
      } else if (items === "stand2") {
        actions.stand3.stop();

        actions.stand2?.reset().play();

        setTimeout(() => {
          actions.stand2?.stop();
          actions.stand3?.reset().play();
        }, 5000);
      } else if (items === "stand3") {
        actions.stand3.stop();

        actions.stand3?.reset().play();

        setTimeout(() => {
          actions.stand3?.stop();
          actions.stand3?.reset().play();
        }, 5000);
      } else if (items === "walk") {
        actions.stand3.stop();

        actions.walk?.reset().play();

        setTimeout(() => {
          actions.walk?.stop();
          actions.stand3?.reset().play();
        }, 5000);
      } else if (items === "run") {
        actions.stand3.stop();

        actions.run?.reset().play();

        setTimeout(() => {
          actions.run?.stop();
          actions.stand3?.reset().play();
        }, 5000);
      } else if (items === "ready") {
        actions.stand3.stop();

        actions.ready?.reset().play();

        setTimeout(() => {
          actions.ready?.stop();
          actions.stand3?.reset().play();
        }, 5000);
      } else if (items === "dodge") {
        actions.stand3.stop();

        actions.dodge?.reset().play();

        setTimeout(() => {
          actions.dodge?.stop();
          actions.stand3?.reset().play();
        }, 5000);
      } else if (items === "wound") {
        actions.stand3.stop();

        actions.wound?.reset().play();

        setTimeout(() => {
          actions.wound?.stop();
          actions.stand3?.reset().play();
        }, 5000);
      } else if (items === "death") {
        actions.stand3.stop();

        actions.death?.reset().play();

        setTimeout(() => {
          actions.death?.stop();
          actions.stand3?.reset().play();
        }, 5000);
      }
    };
  }, [actions, attackRef]);

  return (
    <group ref={modelRef}>
      <primitive object={scene} scale={1.5} position={[0, -1.5, 0]} />
    </group>
  );
}

export default function Page() {
  const attackRef = useRef(null);

  return (
    <div className="relative bg-red-500/70" style={{ width: "100%", height: "100vh" }}>
      {/* 3D Scene */}
      <Canvas camera={{ position: [1, 2, 5], fov: 50 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        <SwampFireModel attackRef={attackRef} />

        <OrbitControls />
      </Canvas>

      <div className="absolute top-5 z-10 w-full flex justify-center">
        <div className="flex gap-5">
          {[
            "stand1",
            "stand2",
            "stand3",
            "walk",
            "run",
            "ready",
            "melee1",
            "dodge",
            "wound",
            "death",
          ].map((item, index) => (
            <button
              key={index}
              className="w-30 h-10 py-2 rounded-[10px] bg-black/80 text-white cursor-pointer"
              onClick={() => attackRef.current?.(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
