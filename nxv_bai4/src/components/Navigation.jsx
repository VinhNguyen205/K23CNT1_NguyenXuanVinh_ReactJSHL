import { NavLink } from "react-router-dom";

function Navigation() {
  return (
    <nav className="app-nav">
      <NavLink to="/" end>Danh sách</NavLink>
      <NavLink to="/add">Thêm mới</NavLink>
    </nav>
  );
}

export default Navigation;