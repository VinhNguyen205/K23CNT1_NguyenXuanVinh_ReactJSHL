import { NavLink } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";

function Sidebar() {
  const { employees } = useEmployees();

  return (
    <aside className="app-sidebar">
      <div className="sidebar-logo">
        <span className="sidebar-logo-icon">
          <span className="material-symbols-outlined">groups</span>
        </span>
        <span className="sidebar-logo-text">HR System</span>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/" end className="sidebar-link">
          <span className="material-symbols-outlined">list_alt</span>
          Danh sách nhân viên
          <span className="sidebar-link-badge">{employees.length}</span>
        </NavLink>
        <NavLink to="/add" className="sidebar-link">
          <span className="material-symbols-outlined">person_add</span>
          Thêm nhân viên
        </NavLink>
        <NavLink to="/thongke" className="sidebar-link">
          <span className="material-symbols-outlined">bar_chart</span>
          Thống kê
        </NavLink>
      </nav>

      <div className="sidebar-widget">
        <div className="sidebar-widget-row">
          <span>Quy mô nhân sự</span>
          <span className="sidebar-widget-value">{employees.length} NV</span>
        </div>
        <div className="sidebar-widget-track">
          <div
            className="sidebar-widget-fill"
            style={{ width: `${Math.min(100, (employees.length / 20) * 100)}%` }}
          ></div>
        </div>
        <p className="sidebar-widget-note">Dữ liệu lưu tự động trên thiết bị</p>
      </div>

      <div className="sidebar-footer">
        <p className="mb-0">Nhóm 3 - ReactJS</p>
        <p className="mb-0">© 2026</p>
      </div>
    </aside>
  );
}

export default Sidebar;