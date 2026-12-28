import { useEffect, useState } from "react";
import {
  Users,
  CalendarDays,
  Clock,
  CheckCircle2,
  Activity,
  RefreshCw,
} from "lucide-react";

import { Link } from "react-router-dom";
import { supabase } from "../../pages/services/supabase/SupabaseClient"

import styles from "./AdminDashboard.module.scss";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    events: 0,
    pending: 0,
    published: 0,
  });

  const [recentEvents, setRecentEvents] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    setLoading(true);
    setError("");

    try {
      const [
        usersCount,
        eventsCount,
        pendingCount,
        publishedCount,
        eventsResult,
        usersResult,
      ] = await Promise.all([
        supabase.from("profiles").select("*", { count: "exact", head: true }),

        supabase.from("events").select("*", { count: "exact", head: true }),

        supabase
          .from("events")
          .select("*", { count: "exact", head: true })
          .eq("status", "pending"),

        supabase
          .from("events")
          .select("*", { count: "exact", head: true })
          .eq("status", "approved"),

        supabase
          .from("events")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(5),

        supabase
          .from("profiles")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(5),
      ]);

      const results = [
        usersCount,
        eventsCount,
        pendingCount,
        publishedCount,
        eventsResult,
        usersResult,
      ];

      const failed = results.find((result) => result.error);

      if (failed) {
        throw failed.error;
      }

      setStats({
        users: usersCount.count ?? 0,
        events: eventsCount.count ?? 0,
        pending: pendingCount.count ?? 0,
        published: publishedCount.count ?? 0,
      });

      setRecentEvents(eventsResult.data ?? []);
      setRecentUsers(usersResult.data ?? []);
    } catch (err) {
      console.error("Dashboard error:", err);
      setError(err.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const cards = [
    {
      title: "Total Users",
      value: stats.users,
      icon: Users,
    },
    {
      title: "Total Events",
      value: stats.events,
      icon: CalendarDays,
    },
    {
      title: "Pending Events",
      value: stats.pending,
      icon: Clock,
    },
    {
      title: "Published Events",
      value: stats.published,
      icon: CheckCircle2,
    },
  ];

  const currentDate = new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatus = (status) => {
    if (status === "approved") return "Published";
    if (status === "pending") return "Pending";
    if (status === "rejected") return "Rejected";
    if (status === "draft") return "Draft";

    return status || "Draft";
  };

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
          <span>{currentDate}</span>
        </div>
      </div>

      {error && (
        <div className={styles.error}>
          <span>{error}</span>

          <button type="button" onClick={loadDashboard}>
            Retry
          </button>
        </div>
      )}

      <div className={styles.statsGrid}>
        {cards.map((item) => {
          const Icon = item.icon;

          return (
            <article className={styles.statCard} key={item.title}>
              <div className={styles.statTop}>
                <div className={styles.statIcon}>
                  <Icon size={21} />
                </div>
              </div>

              <p className={styles.statTitle}>{item.title}</p>

              <h2>{loading ? "..." : item.value}</h2>

              <div className={styles.statChange}>
                <span className={styles.positive}>Live data</span>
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

            <Link to="/admin/events" className={styles.viewButton}>
              View all
            </Link>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>EVENT</th>
                  <th>CATEGORY</th>
                  <th>DATE</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>
                {recentEvents.map((event) => {
                  const status = getStatus(event.status);

                  return (
                    <tr key={event.id}>
                      <td>
                        <div className={styles.eventName}>
                          <span className={styles.eventIcon}>
                            <CalendarDays size={17} />
                          </span>

                          <div>
                            <strong>{event.title}</strong>
                            <small>{event.venue || "—"}</small>
                          </div>
                        </div>
                      </td>

                      <td>{event.category || "—"}</td>

                      <td>{formatDate(event.event_date)}</td>

                      <td>
                        <span
                          className={`${styles.status} ${
                            styles[status.toLowerCase()]
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {!loading && recentEvents.length === 0 && (
              <p className={styles.empty}>No events found.</p>
            )}
          </div>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <h2>Recent Users</h2>
              <p>Newly registered accounts</p>
            </div>

            <Link to="/admin/users" className={styles.viewButton}>
              View all
            </Link>
          </div>

          <div className={styles.usersList}>
            {recentUsers.map((user) => {
              const name = user.full_name || "User";

              return (
                <div className={styles.userItem} key={user.id}>
                  <div className={styles.userAvatar}>
                    {name.charAt(0).toUpperCase()}
                  </div>

                  <div className={styles.userInfo}>
                    <strong>{name}</strong>
                    <small>{formatDate(user.created_at)}</small>
                  </div>

                  <div className={styles.userMeta}>
                    <span>{user.role || "customer"}</span>
                  </div>
                </div>
              );
            })}

            {!loading && recentUsers.length === 0 && (
              <p className={styles.empty}>No users found.</p>
            )}
          </div>
        </section>
      </div>

      <section className={styles.activityPanel}>
        <div className={styles.activityIcon}>
          <Activity size={22} />
        </div>

        <div>
          <h3>Platform Activity</h3>

          <p>
            {loading
              ? "Loading platform data..."
              : `${stats.pending} events are waiting for moderation.`}
          </p>
        </div>

        <button
          type="button"
          className={styles.refreshButton}
          onClick={loadDashboard}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </section>
    </section>
  );
};

export default AdminDashboard;
