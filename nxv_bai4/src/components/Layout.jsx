import { Outlet } from "react-router-dom";
import Header from "./Header";
import Navigation from "./Navigation";
import SiderBar from "./SiderBar";
import Footer from "./Footer";

function Layout({ todos, setTodos }) {
  return (
    <div className="app-layout">
      <Header />
      <Navigation />

      <div className="app-body">
        <SiderBar />
        <main className="app-content">
          <Outlet context={{ todos, setTodos }} />
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default Layout;