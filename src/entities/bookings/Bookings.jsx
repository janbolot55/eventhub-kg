import { useEffect, useState } from "react";
import {
  Search,
  Download,
  Ticket,
  Users,
  Wallet,
  CalendarDays,
  Eye,
} from "lucide-react";

import { supabase } from "../../pages/services/supabase/SupabaseClient";
import styles from "./Bookings.module.scss";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);

  const filters = ["All", "Confirmed", "Pending", "Failed", "Refunded"];

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        setError("");

        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError) throw authError;

        if (!user) {
          throw new Error("Please log in.");
        }

        // Мероприятия текущего организатора
        const { data: events, error: eventsError } = await supabase
          .from("events")
          .select("id, title")
          .eq("organizer_id", user.id);

        if (eventsError) throw eventsError;

        if (!events?.length) {
          setBookings([]);
          return;
        }

        const eventIds = events.map((event) => event.id);

        // Все бронирования этих мероприятий
        const { data: rows, error: bookingsError } = await supabase
          .from("bookings")
          .select("*")
          .in("event_id", eventIds)
          .order("created_at", { ascending: false });

        if (bookingsError) throw bookingsError;

        const userIds = [...new Set(rows.map((item) => item.user_id))];

        let profiles = [];

        if (userIds.length) {
          const { data, error: profilesError } = await supabase
            .from("profiles")
            .select("id, full_name")
            .in("id", userIds);

          if (profilesError) throw profilesError;

          profiles = data || [];
        }

        const statusMap = {
          paid: "Confirmed",
          pending: "Pending",
          failed: "Failed",
          refunded: "Refunded",
        };

        const formatted = rows.map((booking) => {
          const event = events.find((item) => item.id === booking.event_id);

          const profile = profiles.find((item) => item.id === booking.user_id);

          return {
            id: booking.id,
            customer: profile?.full_name || "Customer",
            event: event?.title || "Unknown event",
            date: new Date(booking.created_at).toLocaleDateString("en-GB"),
            tickets: booking.ticket_count,
            amount: Number(booking.total_price),
            status: statusMap[booking.payment_status] || "Pending",
            checkIn: booking.check_in_status,
          };
        });

        setBookings(formatted);
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to load bookings.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  // Статистика
  const confirmed = bookings.filter((item) => item.status === "Confirmed");

  const pending = bookings.filter((item) => item.status === "Pending");

  const revenue = confirmed.reduce((sum, item) => sum + item.amount, 0);

  // Поиск и фильтрация
  const filteredBookings = bookings.filter((booking) => {
    const query = search.trim().toLowerCase();

    const matchesFilter =
      activeFilter === "All" || booking.status === activeFilter;

    const matchesSearch =
      booking.customer.toLowerCase().includes(query) ||
      booking.id.toLowerCase().includes(query) ||
      booking.event.toLowerCase().includes(query);

    return matchesFilter && matchesSearch;
  });

  // Экспорт CSV
  const exportReport = () => {
    const rows = [
      [
        "Booking ID",
        "Customer",
        "Event",
        "Date",
        "Tickets",
        "Amount",
        "Status",
      ],
      ...filteredBookings.map((item) => [
        item.id,
        item.customer,
        item.event,
        item.date,
        item.tickets,
        item.amount,
        item.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => {
            let text = String(value ?? "");

            if (/^[\s]*[=+\-@]/.test(text)) {
              text = "'" + text;
            }

            return `"${text.replace(/"/g, '""')}"`;
          })
          .join(","),
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "eventhub-bookings.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <div>
          <span className={styles.eyebrow}>BOOKING MANAGEMENT</span>
          <h1>Bookings</h1>
          <p>Track ticket reservations and customer payments.</p>
        </div>

        <button
          className={styles.exportButton}
          type="button"
          onClick={exportReport}
          disabled={loading || !filteredBookings.length}
        >
          <Download size={17} />
          Export Report
        </button>
      </div>

      <div className={styles.stats}>
        <article className={styles.statCard}>
          <span className={styles.statIcon}>
            <Ticket size={19} />
          </span>
          <p>Total Bookings</p>
          <h2>{bookings.length}</h2>
          <small>All reservations</small>
        </article>

        <article className={styles.statCard}>
          <span className={styles.statIcon}>
            <Users size={19} />
          </span>
          <p>Confirmed</p>
          <h2>{confirmed.length}</h2>
          <small>Paid bookings</small>
        </article>

        <article className={styles.statCard}>
          <span className={styles.statIcon}>
            <Wallet size={19} />
          </span>
          <p>Total Revenue</p>
          <h2>
            {revenue.toLocaleString("en-US")} <small>сом</small>
          </h2>
          <small>Paid booking revenue</small>
        </article>

        <article className={styles.statCard}>
          <span className={styles.statIcon}>
            <CalendarDays size={19} />
          </span>
          <p>Pending</p>
          <h2>{pending.length}</h2>
          <small>Awaiting payment</small>
        </article>
      </div>

      <div className={styles.bookingPanel}>
        <div className={styles.panelHeader}>
          <div>
            <h2>All Bookings</h2>
            <p>Manage your event reservations.</p>
          </div>

          <div className={styles.search}>
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search booking..."
            />
          </div>
        </div>

        <div className={styles.filters}>
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={activeFilter === filter ? styles.active : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {error && <p style={{ color: "#ef4444" }}>{error}</p>}

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Customer</th>
                <th>Event</th>
                <th>Date</th>
                <th>Tickets</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {!loading &&
                filteredBookings.map((booking) => (
                  <tr key={booking.id}>
                    <td className={styles.bookingId} title={booking.id}>
                      {booking.id.slice(0, 8)}
                    </td>

                    <td>
                      <div className={styles.customer}>
                        <strong>{booking.customer}</strong>
                      </div>
                    </td>

                    <td>{booking.event}</td>
                    <td>{booking.date}</td>
                    <td>{booking.tickets}</td>

                    <td className={styles.amount}>
                      {booking.amount.toLocaleString("en-US")} сом
                    </td>

                    <td>
                      <span
                        className={`${styles.status} ${
                          styles[booking.status.toLowerCase()] || ""
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className={styles.moreButton}
                        title="View details"
                        onClick={() => setSelectedBooking(booking)}
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>

          {loading && <p>Loading bookings...</p>}

          {!loading && !error && filteredBookings.length === 0 && (
            <div className={styles.empty}>
              <Ticket size={30} />
              <h3>No bookings found</h3>
              <p>Try another search or status filter.</p>
            </div>
          )}
        </div>

        <div className={styles.tableFooter}>
          <span>Showing {filteredBookings.length} bookings</span>
        </div>
      </div>

      {selectedBooking && (
        <div className={styles.bookingPanel}>
          <h2>Booking Details</h2>
          <p>ID: {selectedBooking.id}</p>
          <p>Customer: {selectedBooking.customer}</p>
          <p>Event: {selectedBooking.event}</p>
          <p>Date: {selectedBooking.date}</p>
          <p>Tickets: {selectedBooking.tickets}</p>
          <p>Amount: {selectedBooking.amount} сом</p>
          <p>Status: {selectedBooking.status}</p>
          <p>Check-in: {selectedBooking.checkIn}</p>

          <button
            type="button"
            className={styles.exportButton}
            onClick={() => setSelectedBooking(null)}
          >
            Close
          </button>
        </div>
      )}
    </section>
  );
};

export default Bookings;
