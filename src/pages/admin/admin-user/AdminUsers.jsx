import { useEffect, useState } from "react";
import {
  Search,
  Users,
  UserCheck,
  ShieldCheck,
  CalendarDays,
  RefreshCw,
  UserRound,
} from "lucide-react";

import { supabase } from "../../../pages/services/supabase/SupabaseClient";
import styles from "./AdminUsers.module.scss";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [error, setError] = useState("");

  // LOAD USERS
  const loadUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setUsers(data ?? []);
    } catch (err) {
      console.error("Users error:", err);
      setError(err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // UPDATE ROLE
  const updateRole = async (id, role) => {
    setUpdating(id);
    setError("");

    try {
      const { data, error } = await supabase
        .from("profiles")
        .update({ role })
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;

      setUsers((prev) => prev.map((user) => (user.id === id ? data : user)));
    } catch (err) {
      console.error("Role update error:", err);
      setError(err.message || "Failed to update role");
    } finally {
      setUpdating(null);
    }
  };

  // SEARCH + FILTER + SORT
  const filteredUsers = users
    .filter((user) => {
      const name = (user.full_name || "").toLowerCase();
      const email = (user.email || "").toLowerCase();
      const query = search.trim().toLowerCase();

      const matchesSearch = name.includes(query) || email.includes(query);

      const matchesRole = filter === "all" || user.role === filter;

      return matchesSearch && matchesRole;
    })
    .sort((a, b) => {
      switch (sort) {
        case "newest":
          return new Date(b.created_at || 0) - new Date(a.created_at || 0);

        case "oldest":
          return new Date(a.created_at || 0) - new Date(b.created_at || 0);

        case "az":
          return (a.full_name || "").localeCompare(b.full_name || "");

        case "za":
          return (b.full_name || "").localeCompare(a.full_name || "");

        default:
          return 0;
      }
    });

  // STATISTICS
  const stats = [
    {
      title: "Total Users",
      value: users.length,
      description: "All registered users",
      icon: Users,
    },
    {
      title: "Customers",
      value: users.filter((u) => u.role === "customer").length,
      description: "Regular accounts",
      icon: UserCheck,
    },
    {
      title: "Organizers",
      value: users.filter((u) => u.role === "organizer").length,
      description: "Event organizers",
      icon: UserRound,
    },
    {
      title: "Admins",
      value: users.filter((u) => u.role === "admin").length,
      description: "Platform administrators",
      icon: ShieldCheck,
    },
  ];

  // GET INITIALS
  const getInitials = (name) => {
    return (name || "User")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0] || "")
      .join("")
      .toUpperCase();
  };

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>USER MANAGEMENT</span>

          <h1>Users</h1>

          <p>Manage platform users and account roles.</p>
        </div>

        <button
          type="button"
          className={styles.addButton}
          onClick={loadUsers}
          disabled={loading}
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.stats}>
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div className={styles.statCard} key={item.title}>
              <div className={styles.statIcon}>
                <Icon size={22} />
              </div>

              <span>{item.title}</span>

              <strong>{loading ? "..." : item.value}</strong>

              <small>{item.description}</small>
            </div>
          );
        })}
      </div>

      <section className={styles.tableSection}>
        <div className={styles.tableHeading}>
          <div>
            <h2>All Users</h2>
            <p>View and manage registered accounts.</p>
          </div>
        </div>

        {/* TOOLBAR */}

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

          {/* ROLE FILTER */}

          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Roles</option>
            <option value="customer">Customer</option>
            <option value="organizer">Organizer</option>
            <option value="admin">Admin</option>
          </select>

          {/* SORT */}

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="az">Name A–Z</option>
            <option value="za">Name Z–A</option>
          </select>
        </div>

        {/* USERS TABLE */}

        <div className={styles.tableWrapper}>
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Joined Date</th>
                <th>Change Role</th>
              </tr>
            </thead>

            <tbody>
              {!loading &&
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div className={styles.userInfo}>
                        <div className={styles.avatar}>
                          {getInitials(user.full_name)}
                        </div>

                        <div>
                          <strong>{user.full_name || "User"}</strong>

                          <span>{user.email || "—"}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className={styles.role}>
                        {user.role || "customer"}
                      </span>
                    </td>

                    <td>
                      <span className={styles.date}>
                        <CalendarDays size={14} />
                        {formatDate(user.created_at)}
                      </span>
                    </td>

                    <td>
                      <select
                        className={styles.roleSelect}
                        value={user.role || "customer"}
                        disabled={updating === user.id}
                        onChange={(e) => updateRole(user.id, e.target.value)}
                      >
                        <option value="customer">Customer</option>
                        <option value="organizer">Organizer</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                  </tr>
                ))}

              {loading && (
                <tr>
                  <td colSpan={4} className={styles.empty}>
                    Loading users...
                  </td>
                </tr>
              )}

              {!loading && filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={4} className={styles.empty}>
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className={styles.tableFooter}>
          Showing {filteredUsers.length} of {users.length} users
        </div>
      </section>
    </div>
  );
};

export default AdminUsers;
