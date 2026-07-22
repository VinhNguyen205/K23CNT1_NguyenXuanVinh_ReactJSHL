import { useState } from "react";

const thuTu = ["do", "xanh", "vang"];
const config = {
  do: { mau: "red", text: "🔴 Đỏ - Dừng lại" },
  xanh: { mau: "green", text: "🟢 Xanh - Được đi" },
  vang: { mau: "orange", text: "🟡 Vàng - Chuẩn bị" },
};

function TrafficLight() {
  const [den, setDen] = useState("do");

  const chuyenDen = () => {
    const viTri = thuTu.indexOf(den);
    const viTriTiep = (viTri + 1) % thuTu.length;
    setDen(thuTu[viTriTiep]);
  };

  return (
    <div>
      <h2>Đèn giao thông</h2>
      <div
        style={{
          width: 100,
          height: 100,
          borderRadius: "50%",
          backgroundColor: config[den].mau,
          margin: "10px auto",
        }}
      ></div>
      <p>{config[den].text}</p>
      <button onClick={chuyenDen}>Chuyển đèn</button>
    </div>
  );
}

export default TrafficLight;