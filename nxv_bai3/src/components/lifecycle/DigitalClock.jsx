import { useState, useEffect } from "react";

function DigitalClock() {
  const [now, setNow] = useState(new Date());
  const [dangChay, setDangChay] = useState(true);

  useEffect(() => {
    if (!dangChay) return;

    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, [dangChay]);

  return (
    <div>
      <h2>Đồng hồ số</h2>
      <h1>{now.toLocaleTimeString()}</h1>
      <p>{now.toLocaleDateString("vi-VN")}</p>
      <button onClick={() => setDangChay(!dangChay)}>
        {dangChay ? "Tạm dừng" : "Tiếp tục"}
      </button>
    </div>
  );
}

export default DigitalClock;