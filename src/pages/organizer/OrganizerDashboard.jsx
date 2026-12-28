import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  CalendarDays,
  Ticket,
  Wallet,
  Users,
  ArrowUpRight,
  Plus,
  MoreHorizontal,
  MapPin,
  Clock3,
  TrendingUp,
  Eye,
  ChevronRight,
  Activity,
} from "lucide-react";

import { supabase } from "../services/supabase/SupabaseClient";

import styles from "./OrganizerDashboard.module.scss";

const OrganizerDashboard = () => {
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [stats, setStats] = useState({
    totalEvents: 0,
    ticketsSold: 0,
    revenue: 0,
    attendees: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        throw new Error("Please log in first.");
      }

      // Load organizer events
      const { data: eventsData, error: eventsError } = await supabase
        .from("events")
        .select("*")
        .eq("organizer_id", user.id)
        .order("created_at", {
          ascending: false,
        });

      if (eventsError) throw eventsError;

      const myEvents = eventsData ?? [];

      if (myEvents.length === 0) {
        setEvents([]);
        setBookings([]);

        setStats({
          totalEvents: 0,
          ticketsSold: 0,
          revenue: 0,
          attendees: 0,
        });

        return;
      }

      const eventIds = myEvents.map((event) => event.id);

      // Load bookings for organizer events
      const { data: bookingsData, error: bookingsError } = await supabase
        .from("bookings")
        .select("*")
        .in("event_id", eventIds)
        .order("created_at", {
          ascending: false,
        });

      if (bookingsError) throw bookingsError;

      const allBookings = bookingsData ?? [];

      // Only paid bookings count as sales
      const paidBookings = allBookings.filter(
        (booking) => booking.payment_status === "paid",
      );

      const ticketsSold = paidBookings.reduce(
        (sum, booking) => sum + Number(booking.ticket_count || 0),
        0,
      );

      const revenue = paidBookings.reduce(
        (sum, booking) => sum + Number(booking.total_price || 0),
        0,
      );

      const attendees = new Set(paidBookings.map((booking) => booking.user_id))
        .size;

      // Calculate sold tickets for each event
      const eventsWithStats = myEvents.map((event) => {
        const sold = paidBookings
          .filter((booking) => String(booking.event_id) === String(event.id))
          .reduce((sum, booking) => sum + Number(booking.ticket_count || 0), 0);

        return {
          ...event,
          sold,
        };
      });

      // Get customer names
      const userIds = [
        ...new Set(allBookings.map((booking) => booking.user_id)),
      ];

      let profiles = [];

      if (userIds.length > 0) {
        const { data, error: profilesError } = await supabase
          .from("profiles")
          .select("id, full_name")
          .in("id", userIds);

        if (profilesError) {
          console.warn("Profiles error:", profilesError);
        } else {
          profiles = data ?? [];
        }
      }

      const recentBookings = allBookings.slice(0, 5).map((booking) => {
        const customer = profiles.find(
          (profile) => profile.id === booking.user_id,
        );

        const event = myEvents.find(
          (item) => String(item.id) === String(booking.event_id),
        );

        const name = customer?.full_name || "Customer";

        return {
          ...booking,
          name,
          event: event?.title || "Event",
          initials: name
            .split(" ")
            .map((part) => part[0])
            .slice(0, 2)
            .join("")
            .toUpperCase(),
        };
      });

      setEvents(eventsWithStats);
      setBookings(recentBookings);

      setStats({
        totalEvents: myEvents.length,
        ticketsSold,
        revenue,
        attendees,
      });
    } catch (err) {
      console.error("Organizer dashboard error:", err);

      setError(err.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatMoney = (amount) => {
    return `${Number(amount || 0).toLocaleString("ru-RU")} сом`;
  };

  const getStatus = (status) => {
    if (status === "approved") return "Published";
    if (status === "pending") return "Pending";
    if (status === "rejected") return "Rejected";
    if (status === "draft") return "Draft";

    return status || "Draft";
  };

  const cards = [
    {
      title: "Total Events",
      value: stats.totalEvents,
      icon: CalendarDays,
      color: "purple",
    },
    {
      title: "Tickets Sold",
      value: stats.ticketsSold,
      icon: Ticket,
      color: "blue",
    },
    {
      title: "Total Revenue",
      value: formatMoney(stats.revenue),
      icon: Wallet,
      color: "orange",
    },
    {
      title: "Total Attendees",
      value: stats.attendees,
      icon: Users,
      color: "green",
    },
  ];

  return (
    <main className={styles.dashboard}>
      <div className={styles.container}>
        <section className={styles.welcome}>
          <div>
            <span className={styles.eyebrow}>ORGANIZER WORKSPACE</span>

            <h1>
              Welcome back, <span>Organizer!</span>
            </h1>

            <p>Here's what's happening with your events today.</p>
          </div>

          <Link to="/organizer/events/create" className={styles.createButton}>
            <Plus size={18} />
            Create event
          </Link>
        </section>

        {error && (
          <div>
            <p>{error}</p>

            <button type="button" onClick={loadDashboard}>
              Retry
            </button>
          </div>
        )}

        <section className={styles.statsGrid}>
          {cards.map((stat) => {
            const Icon = stat.icon;

            return (
              <article className={styles.statCard} key={stat.title}>
                <div className={styles.statTop}>
                  <span>{stat.title}</span>

                  <span className={`${styles.statIcon} ${styles[stat.color]}`}>
                    <Icon size={20} />
                  </span>
                </div>

                <strong className={styles.statValue}>
                  {loading ? "..." : stat.value}
                </strong>

                <div className={styles.statChange}>
                  <TrendingUp size={14} />
                  Live data
                </div>
              </article>
            );
          })}
        </section>

        <section className={styles.mainGrid}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <div>
                <h2>My Events</h2>
                <p>Manage and track your events</p>
              </div>

              <Link to="/organizer/events" className={styles.viewAll}>
                View all <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className={styles.eventsList}>
              {loading && <p>Loading events...</p>}

              {!loading && events.length === 0 && <p>No events found.</p>}

              {events.slice(0, 3).map((event) => {
                const capacity = Number(event.tickets || 0);

                const percentage =
                  capacity > 0
                    ? Math.min((event.sold / capacity) * 100, 100)
                    : 0;

                const status = getStatus(event.status);

                return (
                  <article className={styles.eventRow} key={event.id}>
                    <img
                      src={
                        event.image_url || event.image || "/images/event-1.jpg"
                      }
                      alt={event.title}
                    />

                    <div className={styles.eventDetails}>
                      <h3>{event.title}</h3>

                      <div className={styles.eventMeta}>
                        <span>
                          <CalendarDays size={14} />
                          {formatDate(event.event_date)}
                        </span>

                        <span>
                          <MapPin size={14} />
                          {event.venue || event.city || "—"}
                        </span>
                      </div>

                      <div className={styles.progressInfo}>
                        <span>
                          {event.sold} / {capacity} tickets sold
                        </span>

                        <strong>{Math.round(percentage)}%</strong>
                      </div>

                      <div className={styles.progressTrack}>
                        <span
                          style={{
                            width: `${percentage}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div className={styles.eventActions}>
                      <span
                        className={`${styles.status} ${
                          status === "Published"
                            ? styles.published
                            : styles.draft
                        }`}
                      >
                        {status}
                      </span>

                      <Link
                        to={`/events/${event.id}`}
                        aria-label={`View ${event.title}`}
                        className={styles.actionIcon}
                      >
                        <Eye size={17} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <aside className={styles.sidePanels}>
            <div className={styles.quickPanel}>
              <div className={styles.panelHeader}>
                <div>
                  <h2>Quick Actions</h2>
                  <p>Manage your workspace</p>
                </div>
              </div>

              <Link
                to="/organizer/events/create"
                className={styles.quickAction}
              >
                <span className={styles.quickIcon}>
                  <Plus size={19} />
                </span>

                <span>
                  <strong>Create event</strong>
                  <small>Publish a new event</small>
                </span>

                <ChevronRight size={17} />
              </Link>

              <Link to="/organizer/bookings" className={styles.quickAction}>
                <span className={`${styles.quickIcon} ${styles.blue}`}>
                  <Ticket size={19} />
                </span>

                <span>
                  <strong>View bookings</strong>
                  <small>Manage ticket reservations</small>
                </span>

                <ChevronRight size={17} />
              </Link>

              <Link to="/organizer/analytics" className={styles.quickAction}>
                <span className={`${styles.quickIcon} ${styles.orange}`}>
                  <Activity size={19} />
                </span>

                <span>
                  <strong>Analytics</strong>
                  <small>Track your performance</small>
                </span>

                <ChevronRight size={17} />
              </Link>
            </div>

            <div className={styles.tipPanel}>
              <span className={styles.tipIcon}>
                <TrendingUp size={20} />
              </span>

              <h3>Grow your audience</h3>

              <p>
                Keep your event details updated and share your events to reach
                more people.
              </p>

              <Link to="/organizer/events">
                Manage events <ArrowUpRight size={15} />
              </Link>
            </div>
          </aside>
        </section>

        <section className={styles.bookingsPanel}>
          <div className={styles.panelHeader}>
            <div>
              <h2>Recent Bookings</h2>
              <p>Latest ticket reservations</p>
            </div>

            <Link to="/organizer/bookings" className={styles.viewAll}>
              View all <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className={styles.tableWrap}>
            <table className={styles.bookingTable}>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Event</th>
                  <th>Date</th>
                  <th>Tickets</th>
                  <th>Amount</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>
                      <div className={styles.customer}>
                        <span>{booking.initials}</span>
                        <strong>{booking.name}</strong>
                      </div>
                    </td>

                    <td>{booking.event}</td>

                    <td>{formatDate(booking.created_at)}</td>

                    <td>{booking.ticket_count}</td>

                    <td className={styles.amount}>
                      {formatMoney(booking.total_price)}
                    </td>

                    <td>
                      <Link
                        to="/organizer/bookings"
                        className={styles.tableAction}
                      >
                        <MoreHorizontal size={19} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {loading && <p>Loading bookings...</p>}

            {!loading && bookings.length === 0 && <p>No bookings found.</p>}
          </div>
        </section>

        <footer className={styles.dashboardFooter}>
          <span>EventHub KG Organizer Workspace</span>

          <span>
            <Clock3 size={13} />
            Dashboard overview
          </span>
        </footer>
      </div>
    </main>
  );
};

export default OrganizerDashboard;
