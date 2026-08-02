import { Link } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";
import { formatTien, tinhThamNien, xuatCSV, DANH_SACH_PHONG_BAN } from "../utils/helpers";
import avatarMacDinh from "../assets/avatar-default.png";

const MAU_SAC = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#06b6d4", "#a855f7"];

function Statistics() {
  const { employees } = useEmployees();

  const thongKeTheoPhongBan = DANH_SACH_PHONG_BAN.map((pb) => ({
    phongBan: pb,
    soLuong: employees.filter((nv) => nv.phongBan === pb).length,
    dangLam: employees.filter((nv) => nv.phongBan === pb && nv.trangThai === "dang_lam").length,
  })).filter((item) => item.soLuong > 0);

  const tongDangLam = employees.filter((nv) => nv.trangThai === "dang_lam").length;
  const tongNghiViec = employees.filter((nv) => nv.trangThai === "nghi_viec").length;
  const maxSoLuong = Math.max(...thongKeTheoPhongBan.map((i) => i.soLuong), 1);
  const tongNV = employees.length || 1;

  // Tạo chuỗi conic-gradient cho biểu đồ tròn
  let goc = 0;
  const phanDoanGradient = thongKeTheoPhongBan
    .map((item, idx) => {
      const phanTram = (item.soLuong / tongNV) * 100;
      const batDau = goc;
      goc += phanTram;
      return `${MAU_SAC[idx % MAU_SAC.length]} ${batDau}% ${goc}%`;
    })
    .join(", ");

  const xuatCSVTheoPhongBan = (phongBan) => {
    const dsNhanVien = employees.filter((nv) => nv.phongBan === phongBan);
    xuatCSV(dsNhanVien, `nhan_vien_${phongBan}.csv`);
  };

  return (
    <div>
      <h2 className="h5 mb-3">Thống kê nhân sự</h2>

      {/* Card tổng quan */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="stat-card stat-total">
            <span className="stat-number">{employees.length}</span>
            <span className="stat-label">Tổng nhân viên</span>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card stat-done">
            <span className="stat-number">{tongDangLam}</span>
            <span className="stat-label">Đang làm việc</span>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card stat-pending">
            <span className="stat-number">{tongNghiViec}</span>
            <span className="stat-label">Đã nghỉ việc</span>
          </div>
        </div>
      </div>

      {/* Biểu đồ */}
      <div className="row g-3 mb-4">
        <div className="col-md-7">
          <div className="card h-100">
            <div className="card-body">
              <h3 className="h6 mb-3">Số nhân viên theo phòng ban</h3>
              <div className="bar-chart">
                {thongKeTheoPhongBan.map((item, idx) => (
                  <div className="bar-chart-row" key={item.phongBan}>
                    <span className="bar-chart-label">{item.phongBan}</span>
                    <div className="bar-chart-track">
                      <div
                        className="bar-chart-fill"
                        style={{
                          width: `${(item.soLuong / maxSoLuong) * 100}%`,
                          background: MAU_SAC[idx % MAU_SAC.length],
                        }}
                      >
                        {item.soLuong}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-5">
          <div className="card h-100">
            <div className="card-body text-center">
              <h3 className="h6 mb-3">Tỉ lệ phân bổ phòng ban</h3>
              <div
                className="pie-chart"
                style={{ background: `conic-gradient(${phanDoanGradient})` }}
              ></div>
              <div className="pie-legend">
                {thongKeTheoPhongBan.map((item, idx) => (
                  <div className="pie-legend-item" key={item.phongBan}>
                    <span
                      className="pie-legend-dot"
                      style={{ background: MAU_SAC[idx % MAU_SAC.length] }}
                    ></span>
                    {item.phongBan} ({item.soLuong})
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Phân nhóm nhân viên theo phòng ban */}
      <h3 className="h6 mb-3">Danh sách phân nhóm theo phòng ban</h3>
      {thongKeTheoPhongBan.map((item, idx) => (
        <div className="card mb-3" key={item.phongBan}>
          <div className="card-header bg-light d-flex justify-content-between align-items-center">
            <span className="fw-semibold">
              <span
                className="pie-legend-dot d-inline-block me-2"
                style={{ background: MAU_SAC[idx % MAU_SAC.length] }}
              ></span>
              {item.phongBan} ({item.soLuong} nhân viên)
            </span>
            <button
              className="btn btn-sm btn-outline-success"
              onClick={() => xuatCSVTheoPhongBan(item.phongBan)}
            >
              📤 Xuất CSV
            </button>
          </div>
          <ul className="list-group list-group-flush">
            {employees
              .filter((nv) => nv.phongBan === item.phongBan)
              .map((nv) => (
                <li key={nv.id} className="list-group-item d-flex align-items-center gap-3">
                  <img src={nv.anh || avatarMacDinh} alt={nv.hoTen} className="employee-thumbnail" />
                  <div className="flex-grow-1">
                    <Link to={`/employees/${nv.id}`} className="fw-semibold text-decoration-none">
                      {nv.hoTen}
                    </Link>
                    <div className="small text-muted">
                      {nv.chucVu} · {tinhThamNien(nv.ngayVaoLam)} năm · {formatTien(nv.luong)}
                    </div>
                  </div>
                  <span className={`badge ${nv.trangThai === "dang_lam" ? "bg-success" : "bg-secondary"}`}>
                    {nv.trangThai === "dang_lam" ? "Đang làm" : "Nghỉ việc"}
                  </span>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default Statistics;