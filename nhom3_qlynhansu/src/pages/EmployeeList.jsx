import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useEmployees } from "../context/EmployeeContext";
import { formatTien, tinhThamNien, xuatCSV, DANH_SACH_PHONG_BAN, DANH_SACH_CHUC_VU } from "../utils/helpers";
import ConfirmModal from "../components/ConfirmModal";
import avatarMacDinh from "../assets/avatar-default.png";

function EmployeeList() {
  const { employees, xoaNhanVien, xoaNhieuNhanVien } = useEmployees();

  const [tuKhoa, setTuKhoa] = useState("");
  const [locPhongBan, setLocPhongBan] = useState("all");
  const [locTrangThai, setLocTrangThai] = useState("all");
  const [locChucVu, setLocChucVu] = useState("all");

  const [sortField, setSortField] = useState("hoTen");
  const [sortDir, setSortDir] = useState("asc");

  const [trang, setTrang] = useState(1);
  const soDongMoiTrang = 5;

  const [selectedIds, setSelectedIds] = useState([]);
  const [modalXoa, setModalXoa] = useState({ show: false, mode: null, target: null });

  // Bước 1: Tìm kiếm
  let ketQua = employees.filter(
    (nv) =>
      nv.hoTen.toLowerCase().includes(tuKhoa.toLowerCase()) ||
      nv.maNV.toLowerCase().includes(tuKhoa.toLowerCase())
  );

  // Bước 2: Lọc
  if (locPhongBan !== "all") ketQua = ketQua.filter((nv) => nv.phongBan === locPhongBan);
  if (locTrangThai !== "all") ketQua = ketQua.filter((nv) => nv.trangThai === locTrangThai);
  if (locChucVu !== "all") ketQua = ketQua.filter((nv) => nv.chucVu === locChucVu);

  // Bước 3: Sắp xếp - dựa vào cột đang click (sortField/sortDir)
  ketQua = [...ketQua].sort((a, b) => {
    let ketQuaSoSanh = 0;
    if (sortField === "hoTen") ketQuaSoSanh = a.hoTen.localeCompare(b.hoTen);
    if (sortField === "ngayVaoLam") ketQuaSoSanh = new Date(a.ngayVaoLam) - new Date(b.ngayVaoLam);
    if (sortField === "luong") ketQuaSoSanh = a.luong - b.luong;
    return sortDir === "asc" ? ketQuaSoSanh : -ketQuaSoSanh;
  });

  // Bước 4: Phân trang
  const tongSoTrang = Math.ceil(ketQua.length / soDongMoiTrang) || 1;
  const ketQuaTrangHienTai = ketQua.slice((trang - 1) * soDongMoiTrang, trang * soDongMoiTrang);

  useEffect(() => {
    setTrang(1);
  }, [tuKhoa, locPhongBan, locTrangThai, locChucVu]);

  // ----- Xử lý click sort trên tiêu đề cột -----
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const muiTenSort = (field) => {
    if (sortField !== field) return "";
    return sortDir === "asc" ? " ▲" : " ▼";
  };

  // ----- Xử lý chọn nhiều -----
  const dangChonHetTrang =
    ketQuaTrangHienTai.length > 0 &&
    ketQuaTrangHienTai.every((nv) => selectedIds.includes(nv.id));

  const toggleChonHet = () => {
    if (dangChonHetTrang) {
      setSelectedIds(selectedIds.filter((id) => !ketQuaTrangHienTai.some((nv) => nv.id === id)));
    } else {
      const idsMoi = ketQuaTrangHienTai.map((nv) => nv.id);
      setSelectedIds([...new Set([...selectedIds, ...idsMoi])]);
    }
  };

  const toggleChonMot = (id) => {
    setSelectedIds(
      selectedIds.includes(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id]
    );
  };

  // ----- Xử lý xóa (modal) -----
  const moModalXoaMot = (nv) => setModalXoa({ show: true, mode: "single", target: nv });
  const moModalXoaNhieu = () => setModalXoa({ show: true, mode: "bulk", target: null });
  const huyModal = () => setModalXoa({ show: false, mode: null, target: null });

  const xacNhanModal = () => {
    if (modalXoa.mode === "single") {
      xoaNhanVien(modalXoa.target.id);
    } else if (modalXoa.mode === "bulk") {
      xoaNhieuNhanVien(selectedIds);
      setSelectedIds([]);
    }
    huyModal();
  };

  // ----- Xuất CSV theo danh sách đang lọc -----
  const handleXuatCSV = () => {
    xuatCSV(ketQua, `danh_sach_nhan_vien_${Date.now()}.csv`);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h5 mb-0">Danh sách nhân viên ({ketQua.length})</h2>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-success btn-sm" onClick={handleXuatCSV}>
            📤 Xuất Excel/CSV
          </button>
          <Link to="/add" className="btn btn-primary btn-sm">
            + Thêm nhân viên
          </Link>
        </div>
      </div>

      {/* Tìm kiếm - lọc */}
      <div className="card mb-3">
        <div className="card-body">
          <div className="row g-2">
            <div className="col-md-4">
              <label className="form-label small fw-bold">Tìm kiếm (tên hoặc mã NV)</label>
              <input
                type="text"
                className="form-control"
                placeholder="Nhập tên hoặc mã NV..."
                value={tuKhoa}
                onChange={(e) => setTuKhoa(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-bold">Phòng ban</label>
              <select className="form-select" value={locPhongBan} onChange={(e) => setLocPhongBan(e.target.value)}>
                <option value="all">Tất cả</option>
                {DANH_SACH_PHONG_BAN.map((pb) => (
                  <option key={pb} value={pb}>{pb}</option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <label className="form-label small fw-bold">Chức vụ</label>
              <select className="form-select" value={locChucVu} onChange={(e) => setLocChucVu(e.target.value)}>
                <option value="all">Tất cả</option>
                {DANH_SACH_CHUC_VU.map((cv) => (
                  <option key={cv} value={cv}>{cv}</option>
                ))}
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label small fw-bold">Trạng thái</label>
              <select className="form-select" value={locTrangThai} onChange={(e) => setLocTrangThai(e.target.value)}>
                <option value="all">Tất cả</option>
                <option value="dang_lam">Đang làm</option>
                <option value="nghi_viec">Nghỉ việc</option>
              </select>
            </div>
          </div>
          <p className="small text-muted mt-2 mb-0">💡 Bấm vào tiêu đề cột "Họ tên", "Thâm niên", "Lương" trong bảng để sắp xếp</p>
        </div>
      </div>

      {/* Thanh công cụ khi đang chọn nhiều */}
      {selectedIds.length > 0 && (
        <div className="bulk-toolbar">
          <span>✓ Đã chọn {selectedIds.length} nhân viên</span>
          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-outline-secondary" onClick={() => setSelectedIds([])}>
              Bỏ chọn
            </button>
            <button className="btn btn-sm btn-danger" onClick={moModalXoaNhieu}>
              Xóa đã chọn
            </button>
          </div>
        </div>
      )}

      {/* Bảng danh sách */}
      <div className="table-responsive">
        <table className="table table-hover align-middle bg-white">
          <thead className="table-light">
            <tr>
              <th>
                <input type="checkbox" checked={dangChonHetTrang} onChange={toggleChonHet} />
              </th>
              <th>Ảnh</th>
              <th>Mã NV</th>
              <th className="sortable-th" onClick={() => handleSort("hoTen")}>
                Họ tên{muiTenSort("hoTen")}
              </th>
              <th>Phòng ban</th>
              <th>Chức vụ</th>
              <th className="sortable-th" onClick={() => handleSort("ngayVaoLam")}>
                Thâm niên{muiTenSort("ngayVaoLam")}
              </th>
              <th className="sortable-th" onClick={() => handleSort("luong")}>
                Lương{muiTenSort("luong")}
              </th>
              <th>Trạng thái</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {ketQuaTrangHienTai.length === 0 ? (
              <tr>
                <td colSpan={10} className="text-center text-muted py-4">
                  Không tìm thấy nhân viên nào
                </td>
              </tr>
            ) : (
              ketQuaTrangHienTai.map((nv) => (
                <tr key={nv.id} className={selectedIds.includes(nv.id) ? "row-selected" : ""}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(nv.id)}
                      onChange={() => toggleChonMot(nv.id)}
                    />
                  </td>
                  <td>
                    <img src={nv.anh || avatarMacDinh} alt={nv.hoTen} className="employee-thumbnail" />
                  </td>
                  <td>{nv.maNV}</td>
                  <td>
                    <Link to={`/employees/${nv.id}`} className="fw-semibold text-decoration-none">
                      {nv.hoTen}
                    </Link>
                  </td>
                  <td>{nv.phongBan}</td>
                  <td>{nv.chucVu}</td>
                  <td>{tinhThamNien(nv.ngayVaoLam)} năm</td>
                  <td>{formatTien(nv.luong)}</td>
                  <td>
                    <span className={`badge ${nv.trangThai === "dang_lam" ? "bg-success" : "bg-secondary"}`}>
                      {nv.trangThai === "dang_lam" ? "Đang làm" : "Nghỉ việc"}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex gap-1">
                      <Link to={`/employees/${nv.id}`} className="btn btn-sm btn-outline-info">Xem</Link>
                      <Link to={`/edit/${nv.id}`} className="btn btn-sm btn-outline-warning">Sửa</Link>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => moModalXoaMot(nv)}>
                        Xóa
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Phân trang */}
      {tongSoTrang > 1 && (
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="small text-muted">
            Trang {trang}/{tongSoTrang} · Hiển thị {ketQuaTrangHienTai.length}/{ketQua.length} nhân viên
          </span>
          <div className="d-flex gap-1">
            <button className="btn btn-sm btn-outline-secondary" disabled={trang === 1} onClick={() => setTrang(trang - 1)}>
              ← Trước
            </button>
            {Array.from({ length: tongSoTrang }, (_, i) => i + 1).map((soTrang) => (
              <button
                key={soTrang}
                className={`btn btn-sm ${trang === soTrang ? "btn-primary" : "btn-outline-secondary"}`}
                onClick={() => setTrang(soTrang)}
              >
                {soTrang}
              </button>
            ))}
            <button className="btn btn-sm btn-outline-secondary" disabled={trang === tongSoTrang} onClick={() => setTrang(trang + 1)}>
              Sau →
            </button>
          </div>
        </div>
      )}

      <ConfirmModal
        show={modalXoa.show}
        title="Xác nhận xóa"
        message={
          modalXoa.mode === "single"
            ? `Bạn có chắc muốn xóa nhân viên "${modalXoa.target?.hoTen}" không? Hành động này không thể hoàn tác.`
            : `Bạn có chắc muốn xóa ${selectedIds.length} nhân viên đã chọn không? Hành động này không thể hoàn tác.`
        }
        onConfirm={xacNhanModal}
        onCancel={huyModal}
      />
    </div>
  );
}

export default EmployeeList;