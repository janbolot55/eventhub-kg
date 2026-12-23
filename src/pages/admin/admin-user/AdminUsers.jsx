import { useState } from "react";
import {
  Search,
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  MoreVertical,
  Mail,
  CalendarDays,
  Plus,
} from "lucide-react";
import styles from "./AdminUsers.module.scss";

const initialUsers = [
  {
    id: 1,
    name: "Alex Morgan",
    email: "alex@example.com",
    role: "Organizer",
    status: "Active",
    joined: "Dec 10, 2026",
    initials: "AM",
  },
  {
    id: 2,
    name: "Sophia Wilson",
    email: "sophia@example.com",
    role: "Customer",
    status: "Active",
    joined: "Dec 08, 2026",
    initials: "SW",
  },
  {
    id: 3,
    name: "Daniel Brown",
    email: "daniel@example.com",
    role: "Organizer",
    status: "Pending",
    joined: "Dec 05, 2026",
    initials: "DB",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@example.com",
    role: "Customer",
    status: "Blocked",
    joined: "Dec 01, 2026",
    initials: "ED",
  },
  {
    id: 5,
    name: "James Miller",
    email: "james@example.com",
    role: "Admin",
    status: "Active",
    joined: "Nov 28, 2026",
    initials: "JM",
  },
];

const AdminUsers = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredUsers = initialUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || user.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>USER MANAGEMENT</span>
          <h1>Users</h1>
          <p>Manage platform users, roles and account access.</p>
        </div>

        <button className={styles.addButton}>
          <Plus size={18} />
          Add User
        </button>
      </div>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <Users />
          </div>
          <span>Total Users</span>
          <strong>2,450</strong>
          <small>All registered users</small>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <UserCheck />
          </div>
          <span>Active Users</span>
          <strong>2,180</strong>
          <small>Accounts active</small>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <ShieldCheck />
          </div>
          <span>Pending</span>
          <strong>185</strong>
          <small>Waiting for approval</small>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <UserX />
          </div>
          <span>Blocked</span>
          <strong>85</strong>
          <small>Restricted accounts</small>
        </div>
      </div>

      <section className={styles.tableSection}>
        <div className={styles.tableHeading}>
          <div>
            <h2>All Users</h2>
            <p>View and manage registered accounts.</p>
          </div>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.search}>
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Blocked">Blocked</option>
          </select>
        </div>

        <div className={styles.tableWrapper}>
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Joined Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className={styles.userInfo}>
                      <div className={styles.avatar}>{user.initials}</div>
                      <div>
                        <strong>{user.name}</strong>
                        <span>
                          <Mail size={13} /> {user.email}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span className={styles.role}>{user.role}</span>
                  </td>

                  <td>
                    <span className={styles.date}>
                      <CalendarDays size={14} />
                      {user.joined}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`${styles.status} ${styles[user.status.toLowerCase()]}`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className={styles.actionButton}
                      aria-label={`Actions for ${user.name}`}
                    >
                      <MoreVertical size={19} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="5" className={styles.empty}>
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className={styles.tableFooter}>
          Showing {filteredUsers.length} of {initialUsers.length} users
        </div>
      </section>
    </div>
  );
};

export default AdminUsers;
