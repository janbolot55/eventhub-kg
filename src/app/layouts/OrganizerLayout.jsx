
import { Outlet, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  PlusCircle,
  Ticket,
  Users,
  ChartNoAxesCombined,
  Settings,
  LogOut,
} from "lucide-react";

import styles from "./OrganizerLayout.module.scss";

const menuItems = [
  {
    title: "Dashboard",
    path: "/organizer",
    icon: LayoutDashboard,
    end: true,
  },
  {
    title: "My Events",
    path: "/organizer/events",
    icon: CalendarDays,
    end: true,
  },
  {
    title: "Create Event",
    path: "/organizer/events/create",
    icon: PlusCircle,
    end: true,
  },
  {
    title: "Bookings",
    path: "/organizer/bookings",
    icon: Ticket,
    end: true,
  },
  {
    title: "Attendees",
    path: "/organizer/attendees",
    icon: Users,
    end: true,
  },
  {
    title: "Analytics",
    path: "/organizer/analytics",
    icon: ChartNoAxesCombined,
    end: true,
  },
];

const OrganizerLayout = () => {
  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          EventHub <span>KG</span>
        </div>

        <div className={styles.profile}>
          <div className={styles.avatar}>O</div>

          <div className={styles.profileInfo}>
            <h3>Organizer</h3>
            <p>Event Manager</p>
          </div>
        </div>

        <nav className={styles.navigation}>
          <p className={styles.navTitle}>WORKSPACE</p>

          {menuItems.map(({ title, path, icon: Icon, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              <Icon size={19} />
              <span>{title}</span>
            </NavLink>
          ))}

          <p className={styles.navTitle}>PREFERENCES</p>

          <NavLink
            to="/organizer/settings"
            end
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ""}`
            }
          >
            <Settings size={19} />
            <span>Settings</span>
          </NavLink>
        </nav>

        <button type="button" className={styles.logout}>
          <LogOut size={19} />
          <span>Log out</span>
        </button>
      </aside>

      <div className={styles.content}>
        <header className={styles.header}>
          <div>
            <h2>Organizer Panel</h2>
            <p>Manage your events and bookings</p>
          </div>

          <div className={styles.headerProfile}>
            <div className={styles.avatar}>O</div>
            <span>Organizer</span>
          </div>
        </header>

        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default OrganizerLayout;
