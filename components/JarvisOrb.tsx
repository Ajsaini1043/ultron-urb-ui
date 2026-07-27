"use client";

import { useEffect, useRef } from "react";
import { createOrbScene } from "../lib/orbScene";

export default function JarvisOrb() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = createOrbScene(containerRef.current);

    return () => {
      scene.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="orb-root"
      style={{
        width: "100vw",
        height: "100vh",
      }}
    />
  );
}