// Tính số năm công tác (thâm niên) từ ngày vào làm đến hiện tại
export function tinhThamNien(ngayVaoLam) {
  if (!ngayVaoLam) return 0;
  const ngayVao = new Date(ngayVaoLam);
  const now = new Date();
  let namCongTac = now.getFullYear() - ngayVao.getFullYear();
  const chuaDenNgay =
    now.getMonth() < ngayVao.getMonth() ||
    (now.getMonth() === ngayVao.getMonth() && now.getDate() < ngayVao.getDate());
  if (chuaDenNgay) namCongTac -= 1;
  return Math.max(namCongTac, 0);
}

// Định dạng số thành tiền VNĐ
export function formatTien(soTien) {
  return Number(soTien || 0).toLocaleString("vi-VN") + " đ";
}

// Sinh mã nhân viên tự động dạng NV001, NV002...
export function sinhMaNV(danhSachNV) {
  if (danhSachNV.length === 0) return "NV001";
  const soLon = danhSachNV.reduce((max, nv) => {
    const so = parseInt(nv.maNV.replace("NV", ""), 10) || 0;
    return so > max ? so : max;
  }, 0);
  const soMoi = soLon + 1;
  return "NV" + String(soMoi).padStart(3, "0");
}

export const DANH_SACH_PHONG_BAN = ["Kinh doanh", "Kế toán", "Nhân sự", "IT", "Marketing", "Kho vận"];
export const DANH_SACH_CHUC_VU = ["Nhân viên", "Trưởng nhóm", "Phó phòng", "Trưởng phòng", "Giám đốc", "Thực tập sinh"];
// Xuất danh sách ra file CSV (mở được bằng Excel)
export function xuatCSV(danhSach, tenFile = "danh_sach.csv") {
  if (!danhSach || danhSach.length === 0) {
    alert("Không có dữ liệu để xuất");
    return;
  }

  const headers = ["Mã NV", "Họ tên", "Phòng ban", "Chức vụ", "Ngày vào làm", "Lương", "Email", "SĐT", "Địa chỉ", "Trạng thái"];

  const rows = danhSach.map((nv) => [
    nv.maNV,
    nv.hoTen,
    nv.phongBan,
    nv.chucVu,
    nv.ngayVaoLam,
    nv.luong,
    nv.email,
    nv.sdt,
    nv.diaChi,
    nv.trangThai === "dang_lam" ? "Đang làm" : "Nghỉ việc",
  ]);

  const noiDung = [headers, ...rows]
    .map((hang) => hang.map((o) => `"${String(o ?? "").replace(/"/g, '""')}"`).join(","))
    .join("\n");

  // Thêm BOM để Excel đọc đúng tiếng Việt có dấu
  const blob = new Blob(["\uFEFF" + noiDung], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", tenFile);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}