import { createContext, useContext, useState, useEffect } from "react";
import { sinhMaNV } from "../utils/helpers";

const EmployeeContext = createContext();

// Dữ liệu mẫu
const DU_LIEU_MAU = [
  {
    id: 1,
    maNV: "NV001",
    hoTen: "Nguyễn Văn An",
    phongBan: "IT",
    chucVu: "Trưởng phòng",
    ngayVaoLam: "2020-03-15",
    luong: 25000000,
    email: "an.nguyen@company.com",
    sdt: "0901234567",
    diaChi: "Hà Nội",
    anh: "",
    trangThai: "dang_lam",
  },
  {
    id: 2,
    maNV: "NV002",
    hoTen: "Trần Thị Bình",
    phongBan: "Kế toán",
    chucVu: "Nhân viên",
    ngayVaoLam: "2022-06-01",
    luong: 12000000,
    email: "binh.tran@company.com",
    sdt: "0912345678",
    diaChi: "Hồ Chí Minh",
    anh: "",
    trangThai: "dang_lam",
  },
  {
    id: 3,
    maNV: "NV003",
    hoTen: "Lê Văn Cường",
    phongBan: "Kinh doanh",
    chucVu: "Nhân viên",
    ngayVaoLam: "2019-01-10",
    luong: 15000000,
    email: "cuong.le@company.com",
    sdt: "0923456789",
    diaChi: "Đà Nẵng",
    anh: "",
    trangThai: "nghi_viec",
  },
];

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState(() => {
    const data = JSON.parse(localStorage.getItem("employees"));
    return data && data.length > 0 ? data : DU_LIEU_MAU;
  });
  const [globalSearch, setGlobalSearch] = useState("");
  const [toast, setToast] = useState(null); // { message, type }

  // Đồng bộ xuống LocalStorage mỗi khi danh sách thay đổi
  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  // Tự ẩn toast sau 2.5s
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const hienToast = (message, type = "success") => setToast({ message, type });

  const themNhanVien = (nhanVienMoi) => {
    const id = employees.length === 0 ? 1 : Math.max(...employees.map((nv) => nv.id)) + 1;
    const maNV = sinhMaNV(employees);
    setEmployees([...employees, { ...nhanVienMoi, id, maNV }]);
    hienToast(`Đã thêm nhân viên ${nhanVienMoi.hoTen}`, "success");
  };

  const suaNhanVien = (id, duLieuMoi) => {
    setEmployees(employees.map((nv) => (nv.id === id ? { ...nv, ...duLieuMoi } : nv)));
    hienToast(`Đã cập nhật thông tin ${duLieuMoi.hoTen}`, "success");
  };

  const xoaNhanVien = (id) => {
    const nv = employees.find((e) => e.id === id);
    setEmployees(employees.filter((nv) => nv.id !== id));
    hienToast(`Đã xóa nhân viên ${nv?.hoTen}`, "error");
  };

  const xoaNhieuNhanVien = (ids) => {
    setEmployees(employees.filter((nv) => !ids.includes(nv.id)));
    hienToast(`Đã xóa ${ids.length} nhân viên`, "error");
  };

  const timTheoId = (id) => employees.find((nv) => nv.id === Number(id));

  return (
    <EmployeeContext.Provider
      value={{
        employees,
        themNhanVien,
        suaNhanVien,
        xoaNhanVien,
        xoaNhieuNhanVien,
        timTheoId,
        toast,
        setToast,
        globalSearch,
        setGlobalSearch,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployees() {
  return useContext(EmployeeContext);
}