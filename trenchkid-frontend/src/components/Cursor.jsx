import { useState, useEffect } from "react";

export default function Cursor({ big }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className={`cursor${big ? " big" : ""}`}
      style={{ left: pos.x, top: pos.y }}
    />
  );
}
