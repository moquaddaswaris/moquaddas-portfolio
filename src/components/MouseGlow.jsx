import { useState } from "react";

export default function Spotlight() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={(e) =>
        setPosition({ x: e.clientX, y: e.clientY })
      }
      className="fixed inset-0 pointer-events-none"
      style={{
        background: `radial-gradient(
          300px at ${position.x}px ${position.y}px,
          rgba(59,130,246,0.12),
          transparent 70%
        )`,
      }}
    />
  );
}