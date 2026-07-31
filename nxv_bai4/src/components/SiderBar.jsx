import { NavLink } from "react-router-dom";

function SiderBar() {
  return (
    <aside className="app-sidebar">
      <p className="sidebar-title">Danh mục</p>
      <ul className="sidebar-menu">
        <li>
          <NavLink to="/" end>
            🏠 Trang chủ
          </NavLink>
        </li>
        <li>
          <NavLink to="/add">
            ➕ Thêm mới
          </NavLink>
        </li>
      </ul>
    </aside>
  );
}

export default SiderBar;