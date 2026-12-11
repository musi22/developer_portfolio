"use client";

import React, { useMemo } from "react";

// Crisp 5x5 pixel-block glyph definitions for physical 3D typography ("RASHMI SHAW")
const GLYPHS: Record<string, string[]> = {
  R: ["11110", "10001", "11110", "10100", "10011"],
  A: ["01110", "10001", "11111", "10001", "10001"],
  S: ["01111", "10000", "01110", "00001", "11110"],
  H: ["10001", "10001", "11111", "10001", "10001"],
  M: ["10001", "11011", "10101", "10001", "10001"],
  I: ["11111", "00100", "00100", "00100", "11111"],
  W: ["10001", "10001", "10101", "11011", "10001"],
  " ": ["00000", "00000", "00000", "00000", "00000"],
};

export function BlockLetters3D({
  text,
  position = [0, 0, 0],
  blockSize = 0.24,
  color = "#F8FAFC",
  emissive = "#60A5FA",
}: {
  text: string;
  position?: [number, number, number];
  blockSize?: number;
  color?: string;
  emissive?: string;
}) {
  const cubes = useMemo(() => {
    const out: Array<[number, number, number]> = [];
    const chars = text.toUpperCase().split("");
    const letterStep = blockSize * 6;
    const totalWidth = chars.length * letterStep - blockSize;
    const startX = -totalWidth / 2;

    chars.forEach((ch, ci) => {
      const glyph = GLYPHS[ch] ?? GLYPHS[" "];
      glyph.forEach((row, ri) => {
        for (let col = 0; col < row.length; col++) {
          if (row[col] === "1") {
            const x = startX + ci * letterStep + col * blockSize;
            const y = (4 - ri) * blockSize;
            out.push([x, y, 0]);
          }
        }
      });
    });

    return out;
  }, [text, blockSize]);

  return (
    <group position={position}>
      {cubes.map(([x, y, z], idx) => (
        <mesh key={idx} castShadow position={[x, y, z]}>
          <boxGeometry args={[blockSize * 0.94, blockSize * 0.94, blockSize * 1.4]} />
          <meshStandardMaterial
            color={color}
            emissive={emissive}
            emissiveIntensity={0.45}
            roughness={0.25}
            metalness={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}
