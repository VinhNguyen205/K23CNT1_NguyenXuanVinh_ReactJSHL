import { useState, useEffect } from "react";

function MouseTracker() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [bat, setBat] = useState(true);

  useEffect(() => {
    if (!bat) return;

    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [bat]);

  return (
    <div style={{ position: "relative", height: 300, border: "1px solid #ccc" }}>
      <h2>Theo dõi vị trí chuột</h2>
      <p>Tọa độ: X = {pos.x}, Y = {pos.y}</p>
      <button onClick={() => setBat(!bat)}>{bat ? "Tắt" : "Bật"}</button>

      {bat && (
        <div
          style={{
            position: "fixed",
            left: pos.x,
            top: pos.y,
            width: 20,
            height: 20,
            background: "tomato",
            pointerEvents: "none",
          }}
        ></div>
      )}
    </div>
  );
}

export default MouseTracker;