import { useState } from "react";

function Calculator() {
  const [so1, setSo1] = useState(0);
  const [so2, setSo2] = useState(0);
  const [ketQua, setKetQua] = useState(null);
  const [loi, setLoi] = useState("");

  const tinh = (phepTinh) => {
    setLoi("");
    let result;
    switch (phepTinh) {
      case "+":
        result = Number(so1) + Number(so2);
        break;
      case "-":
        result = Number(so1) - Number(so2);
        break;
      case "*":
        result = Number(so1) * Number(so2);
        break;
      case "/":
        if (Number(so2) === 0) {
          setLoi("Không thể chia cho 0");
          setKetQua(null);
          return;
        }
        result = Number(so1) / Number(so2);
        break;
      default:
        return;
    }
    setKetQua(result);
  };

  return (
    <div>
      <h2>Máy tính đơn giản</h2>
      <input type="number" value={so1} onChange={(e) => setSo1(e.target.value)} />
      <input type="number" value={so2} onChange={(e) => setSo2(e.target.value)} />
      <div>
        <button onClick={() => tinh("+")}>+</button>
        <button onClick={() => tinh("-")}>-</button>
        <button onClick={() => tinh("*")}>×</button>
        <button onClick={() => tinh("/")}>÷</button>
      </div>
      {loi && <p style={{ color: "red" }}>{loi}</p>}
      {ketQua !== null && <h3>Kết quả: {ketQua}</h3>}
    </div>
  );
}

export default Calculator;