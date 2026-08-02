import { useNavigate, useLocation } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";

const TIEU_DE_THEO_ROUTE = {
  "/": { title: "Danh sách nhân viên", subtitle: "Toàn bộ hồ sơ nhân sự trong hệ thống" },
  "/add": { title: "Thêm nhân viên mới", subtitle: "Nhập thông tin hồ sơ nhân viên" },
  "/thongke": { title: "Thống kê nhân sự", subtitle: "Số liệu tổng quan theo phòng ban" },
};

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { globalSearch, setGlobalSearch } = useEmployees();

  // Nếu route hiện tại không nằm trong bảng trên (VD: /edit/:id, /employees/:id), dùng tiêu đề mặc định
  const thongTinTrang =
    TIEU_DE_THEO_ROUTE[location.pathname] || {
      title: "Quản lý Nhân sự",
      subtitle: "Theo dõi hồ sơ, phòng ban và thâm niên nhân viên",
    };

  const homNay = new Date().toLocaleDateString("vi-VN", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <header className="app-topbar">
      <div>
        <h1 className="topbar-title">{thongTinTrang.title}</h1>
        <p className="topbar-subtitle">{thongTinTrang.subtitle} · {homNay}</p>
      </div>

      <div className="topbar-actions">
        <div className="topbar-search">
          <span className="material-symbols-outlined">search</span>
          <input
            type="text"
            placeholder="Tìm tên hoặc mã NV..."
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
          />
          {globalSearch && (
            <button className="topbar-search-clear" onClick={() => setGlobalSearch("")}>
              <span className="material-symbols-outlined">close</span>
            </button>
          )}
        </div>

<div className="topbar-notif-wrapper">
  <button className="topbar-icon-btn" title="Thông báo">
    <span className="material-symbols-outlined">notifications</span>
  </button>
  <div className="topbar-notif-dropdown">
    <div className="topbar-notif-header">Thông báo</div>
    <div className="topbar-notif-empty">
      <span className="material-symbols-outlined">notifications_off</span>
      <p>Bạn chưa có thông báo nào</p>
    </div>
  </div>
</div>

        <button className="btn btn-primary btn-sm" onClick={() => navigate("/add")}>
          <span className="material-symbols-outlined align-middle" style={{ fontSize: 16 }}>add</span>{" "}
          Thêm nhân viên
        </button>

        <div className="topbar-profile">
          <div className="topbar-avatar">
            <span className="material-symbols-outlined">admin_panel_settings</span>
          </div>
          <div className="topbar-profile-text">
            <p>Quản Trị Viên</p>
            <span>HR Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;