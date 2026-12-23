import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Tags,
  Settings,
  LogOut,
  ClipboardList,
} from "lucide-react";

import { useMain } from "../provider/MainProvider";
import styles from "./AdminLayout.module.scss";

const AdminLayout = () => {
  const { profile, logout } = useMain();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const navClass = ({ isActive }) =>
    `${styles.navLink} ${isActive ? styles.active : ""}`;

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          EventHub <span>KG</span>
        </div>

        <div className={styles.adminInfo}>
          <div className={styles.avatar}>A</div>
          <div>
            <h3>{profile?.full_name || "Administrator"}</h3>
            <p>Admin</p>
          </div>
        </div>

        <nav className={styles.navigation}>
          <p className={styles.navTitle}>MAIN MENU</p>

          <NavLink to="/admin" end className={navClass}>
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/admin/events" className={navClass}>
            <CalendarDays size={19} />
            <span>Events</span>
          </NavLink>

          <NavLink to="/admin/users" className={navClass}>
            <Users size={19} />
            <span>Users</span>
          </NavLink>

          <NavLink to="/admin/applications" className={navClass}>
            <ClipboardList size={19} />
            <span>Applications</span>
          </NavLink>

          <NavLink to="/admin/categories" className={navClass}>
            <Tags size={19} />
            <span>Categories</span>
          </NavLink>

          <p className={styles.navTitle}>SYSTEM</p>

          <NavLink to="/admin/settings" className={navClass}>
            <Settings size={19} />
            <span>Settings</span>
          </NavLink>
        </nav>

        <button type="button" className={styles.logout} onClick={handleLogout}>
          <LogOut size={19} />
          <span>Log out</span>
        </button>
      </aside>

      <div className={styles.content}>
        <header className={styles.header}>
          <div>
            <h2>Admin Panel</h2>
            <p>Manage your EventHub KG platform</p>
          </div>

          <div className={styles.headerProfile}>
            <div className={styles.avatar}>A</div>
            <span>{profile?.full_name || "Administrator"}</span>
          </div>
        </header>

        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
