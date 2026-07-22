import { useState } from "react";

const products = [
  { id: 1, name: "iPhone 15 Pro Max", price: 29990000, category: "Điện thoại" },
  { id: 2, name: "iPhone 14", price: 17990000, category: "Điện thoại" },
  { id: 3, name: "AirPods Pro 2", price: 5990000, category: "Phụ kiện" },
  { id: 4, name: "Apple Watch Series 9", price: 9990000, category: "Phụ kiện" },
  { id: 5, name: "Cáp sạc Type-C to Lightning", price: 490000, category: "Phụ kiện" },
];

function ProductFilter() {
  const [tuKhoa, setTuKhoa] = useState("");
  const [danhMuc, setDanhMuc] = useState("Tất cả");
  const [sapXep, setSapXep] = useState("none");

  let ketQua = products.filter((p) =>
    p.name.toLowerCase().includes(tuKhoa.toLowerCase())
  );

  if (danhMuc !== "Tất cả") {
    ketQua = ketQua.filter((p) => p.category === danhMuc);
  }

  if (sapXep === "asc") {
    ketQua = [...ketQua].sort((a, b) => a.price - b.price);
  } else if (sapXep === "desc") {
    ketQua = [...ketQua].sort((a, b) => b.price - a.price);
  }

  return (
    <div>
      <h2>Bộ lọc sản phẩm</h2>
      <input
        placeholder="Tìm kiếm sản phẩm..."
        value={tuKhoa}
        onChange={(e) => setTuKhoa(e.target.value)}
      />
      <select value={danhMuc} onChange={(e) => setDanhMuc(e.target.value)}>
        <option>Tất cả</option>
        <option>Điện thoại</option>
        <option>Phụ kiện</option>
      </select>
      <select value={sapXep} onChange={(e) => setSapXep(e.target.value)}>
        <option value="none">Không sắp xếp</option>
        <option value="asc">Giá tăng dần</option>
        <option value="desc">Giá giảm dần</option>
      </select>

      <p>Tìm thấy {ketQua.length} sản phẩm</p>
      <ul>
        {ketQua.map((p) => (
          <li key={p.id}>
            {p.name} - {p.price.toLocaleString()} đ ({p.category})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductFilter;