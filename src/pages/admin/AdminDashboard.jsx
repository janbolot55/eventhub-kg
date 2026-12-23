import {
  Users,
  CalendarDays,
  Ticket,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Activity,
  Clock,
  CheckCircle2,
} from "lucide-react";

import styles from "./AdminDashboard.module.scss";

const stats = [
  {
    title: "Total Users",
    value: "12,840",
    change: "+12.8%",
    positive: true,
    icon: Users,
  },
  {
    title: "Total Events",
    value: "486",
    change: "+8.2%",
    positive: true,
    icon: CalendarDays,
  },
  {
    title: "Total Bookings",
    value: "8,294",
    change: "+18.4%",
    positive: true,
    icon: Ticket,
  },
  {
    title: "Total Revenue",
    value: "₸ 2.4M",
    change: "-2.4%",
    positive: false,
    icon: Wallet,
  },
];

const recentEvents = [
  {
    id: 1,
    name: "Mountain Music Festival",
    organizer: "Event Pro KG",
    date: "Dec 24, 2026",
    status: "Published",
    category: "Music",
  },
  {
    id: 2,
    name: "Night of Champions",
    organizer: "Sport Arena",
    date: "Dec 28, 2026",
    status: "Pending",
    category: "Sports",
  },
  {
    id: 3,
    name: "Art Space Exhibition",
    organizer: "Creative Studio",
    date: "Jan 05, 2027",
    status: "Published",
    category: "Art",
  },
  {
    id: 4,
    name: "New Year Concert",
    organizer: "Bishkek Events",
    date: "Dec 31, 2026",
    status: "Rejected",
    category: "Concert",
  },
];

const recentUsers = [
  {
    id: 1,
    name: "Aibek Ulanov",
    email: "aibek@gmail.com",
    role: "Organizer",
    status: "Active",
  },
  {
    id: 2,
    name: "Mira Asanova",
    email: "mira@gmail.com",
    role: "Customer",
    status: "Active",
  },
  {
    id: 3,
    name: "Daniel Smith",
    email: "daniel@gmail.com",
    role: "Customer",
    status: "Pending",
  },
];

const AdminDashboard = () => {
  return (
    <section className={styles.dashboard}>
      <div className={styles.pageHeader}>
        <div>
          <span className={styles.eyebrow}>OVERVIEW</span>
          <h1>Dashboard</h1>
          <p>Monitor and manage your EventHub platform.</p>
        </div>

        <div className={styles.date}>
          <Clock size={16} />
          <span>December 2026</span>
        </div>
      </div>

      <div className={styles.statsGrid}>
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <article className={styles.statCard} key={item.title}>
              <div className={styles.statTop}>
                <div className={styles.statIcon}>
                  <Icon size={21} />
                </div>

                <button type="button" className={styles.moreButton}>
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <p className={styles.statTitle}>{item.title}</p>
              <h2>{item.value}</h2>

              <div className={styles.statChange}>
                {item.positive ? (
                  <ArrowUpRight size={15} />
                ) : (
                  <ArrowDownRight size={15} />
                )}

                <span
                  className={item.positive ? styles.positive : styles.negative}
                >
                  {item.change}
                </span>

                <span>vs last month</span>
              </div>
            </article>
          );
        })}
      </div>

      <div className={styles.activityGrid}>
        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <h2>Recent Events</h2>
              <p>Latest events created on the platform</p>
            </div>

            <button type="button" className={styles.viewButton}>
              View all
            </button>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>EVENT</th>
                  <th>ORGANIZER</th>
                  <th>DATE</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>
                {recentEvents.map((event) => (
                  <tr key={event.id}>
                    <td>
                      <div className={styles.eventName}>
                        <span className={styles.eventIcon}>
                          <CalendarDays size={17} />
                        </span>
                        <div>
                          <strong>{event.name}</strong>
                          <small>{event.category}</small>
                        </div>
                      </div>
                    </td>
                    <td>{event.organizer}</td>
                    <td>{event.date}</td>
                    <td>
                      <span
                        className={`${styles.status} ${
                          styles[event.status.toLowerCase()]
                        }`}
                      >
                        {event.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <h2>Recent Users</h2>
              <p>Newly registered accounts</p>
            </div>

            <button type="button" className={styles.viewButton}>
              View all
            </button>
          </div>

          <div className={styles.usersList}>
            {recentUsers.map((user) => (
              <div className={styles.userItem} key={user.id}>
                <div className={styles.userAvatar}>{user.name.charAt(0)}</div>

                <div className={styles.userInfo}>
                  <strong>{user.name}</strong>
                  <small>{user.email}</small>
                </div>

                <div className={styles.userMeta}>
                  <span>{user.role}</span>
                  <small
                    className={
                      user.status === "Active"
                        ? styles.userActive
                        : styles.userPending
                    }
                  >
                    {user.status}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className={styles.activityPanel}>
        <div className={styles.activityIcon}>
          <Activity size={22} />
        </div>

        <div>
          <h3>Platform is running smoothly</h3>
          <p>
            All systems are operational. Your platform activity is looking good.
          </p>
        </div>

        <CheckCircle2 size={22} className={styles.checkIcon} />
      </section>
    </section>
  );
};

export default AdminDashboard;
