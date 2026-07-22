import { useState } from "react";

function StudentManager() {
  const [sinhViens, setSinhViens] = useState([]);
  const [maSV, setMaSV] = useState("");
  const [hoTen, setHoTen] = useState("");
  const [diem1, setDiem1] = useState("");
  const [diem2, setDiem2] = useState("");

  const themSV = () => {
    if (!maSV || !hoTen) return;
    const dtb = (Number(diem1) + Number(diem2)) / 2;
    setSinhViens([
      ...sinhViens,
      { id: Date.now(), maSV, hoTen, diem1: Number(diem1), diem2: Number(diem2), dtb },
    ]);
    setMaSV("");
    setHoTen("");
    setDiem1("");
    setDiem2("");
  };

  const xoaSV = (id) => {
    setSinhViens(sinhViens.filter((sv) => sv.id !== id));
  };

  const tongSV = sinhViens.length;
  const dtbLop =
    tongSV === 0 ? 0 : sinhViens.reduce((sum, sv) => sum + sv.dtb, 0) / tongSV;

  return (
    <div>
      <h2>Quản lý sinh viên</h2>
      <div>
        <input placeholder="Mã SV" value={maSV} onChange={(e) => setMaSV(e.target.value)} />
        <input placeholder="Họ tên" value={hoTen} onChange={(e) => setHoTen(e.target.value)} />
        <input
          type="number"
          placeholder="Điểm 1"
          value={diem1}
          onChange={(e) => setDiem1(e.target.value)}
        />
        <input
          type="number"
          placeholder="Điểm 2"
          value={diem2}
          onChange={(e) => setDiem2(e.target.value)}
        />
        <button onClick={themSV}>Thêm</button>
      </div>

      <table border="1" cellPadding="6" style={{ marginTop: 15, borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Mã SV</th>
            <th>Họ tên</th>
            <th>Điểm 1</th>
            <th>Điểm 2</th>
            <th>ĐTB</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {sinhViens.map((sv) => (
            <tr key={sv.id}>
              <td>{sv.maSV}</td>
              <td>{sv.hoTen}</td>
              <td>{sv.diem1}</td>
              <td>{sv.diem2}</td>
              <td>{sv.dtb.toFixed(2)}</td>
              <td>
                <button onClick={() => xoaSV(sv.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>Tổng số sinh viên: {tongSV}</p>
      <p>ĐTB lớp: {dtbLop.toFixed(2)}</p>
    </div>
  );
}

export default StudentManager;