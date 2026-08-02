import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="app-sidebar">
      <div className="sidebar-logo">
        <span className="sidebar-logo-icon">👥</span>
        <span className="sidebar-logo-text">HR System</span>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/" end className="sidebar-link">
          <span className="sidebar-link-icon">📋</span>
          Danh sách nhân viên
        </NavLink>
        <NavLink to="/add" className="sidebar-link">
          <span className="sidebar-link-icon">➕</span>
          Thêm nhân viên
        </NavLink>
        <NavLink to="/thongke" className="sidebar-link">
          <span className="sidebar-link-icon">📊</span>
          Thống kê
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <p className="mb-0">Nhóm 3 - ReactJS</p>
        <p className="mb-0">© 2026</p>
      </div>
    </aside>
  );
}

export default Sidebar;