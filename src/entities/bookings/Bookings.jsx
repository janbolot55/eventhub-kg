import { useState } from "react";
import {
  Search,
  Download,
  Ticket,
  Users,
  Wallet,
  TrendingUp,
  CalendarDays,
  MoreVertical,
  Eye,
} from "lucide-react";
import styles from "./Bookings.module.scss";

const bookingsData = [
  {
    id: "BK-1024",
    customer: "Alexander Smith",
    email: "alex.smith@email.com",
    event: "Mountain Music Festival",
    date: "Aug 24, 2026",
    tickets: 2,
    amount: "1,000",
    status: "Confirmed",
  },
  {
    id: "BK-1025",
    customer: "Emma Johnson",
    email: "emma.j@email.com",
    event: "Night of Champions",
    date: "Sep 12, 2026",
    tickets: 1,
    amount: "500",
    status: "Confirmed",
  },
  {
    id: "BK-1026",
    customer: "Daniel Brown",
    email: "daniel.b@email.com",
    event: "Mountain Music Festival",
    date: "Aug 24, 2026",
    tickets: 3,
    amount: "1,500",
    status: "Pending",
  },
  {
    id: "BK-1027",
    customer: "Sophia Wilson",
    email: "sophia.w@email.com",
    event: "Art Space Exhibition",
    date: "Oct 05, 2026",
    tickets: 2,
    amount: "800",
    status: "Cancelled",
  },
  {
    id: "BK-1028",
    customer: "Michael Davis",
    email: "michael.d@email.com",
    event: "Night of Champions",
    date: "Sep 12, 2026",
    tickets: 4,
    amount: "2,000",
    status: "Confirmed",
  },
  {
    id: "BK-1029",
    customer: "Olivia Martin",
    email: "olivia.m@email.com",
    event: "Mountain Music Festival",
    date: "Aug 24, 2026",
    tickets: 1,
    amount: "500",
    status: "Pending",
  },
];

const Bookings = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filters = ["All", "Confirmed", "Pending", "Cancelled"];

  const filteredBookings = bookingsData.filter((booking) => {
    const matchesFilter =
      activeFilter === "All" || booking.status === activeFilter;

    const query = search.toLowerCase();

    const matchesSearch =
      booking.customer.toLowerCase().includes(query) ||
      booking.id.toLowerCase().includes(query) ||
      booking.event.toLowerCase().includes(query);

    return matchesFilter && matchesSearch;
  });

  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <div>
          <span className={styles.eyebrow}>BOOKING MANAGEMENT</span>
          <h1>Bookings</h1>
          <p>Track ticket reservations and customer payments.</p>
        </div>

        <button className={styles.exportButton} type="button">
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
          <h2>248</h2>
          <small>All reservations</small>
        </article>

        <article className={styles.statCard}>
          <span className={styles.statIcon}>
            <Users size={19} />
          </span>
          <p>Confirmed</p>
          <h2>210</h2>
          <small>Successful bookings</small>
        </article>

        <article className={styles.statCard}>
          <span className={styles.statIcon}>
            <Wallet size={19} />
          </span>
          <p>Total Revenue</p>
          <h2>
            635K <small>сом</small>
          </h2>
          <small>
            <TrendingUp size={13} /> Booking revenue
          </small>
        </article>

        <article className={styles.statCard}>
          <span className={styles.statIcon}>
            <CalendarDays size={19} />
          </span>
          <p>Pending</p>
          <h2>18</h2>
          <small>Awaiting confirmation</small>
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
                <th></th>
              </tr>
            </thead>

            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking.id}>
                  <td className={styles.bookingId}>{booking.id}</td>
                  <td>
                    <div className={styles.customer}>
                      <strong>{booking.customer}</strong>
                      <span>{booking.email}</span>
                    </div>
                  </td>
                  <td>{booking.event}</td>
                  <td>{booking.date}</td>
                  <td>{booking.tickets}</td>
                  <td className={styles.amount}>{booking.amount} сом</td>
                  <td>
                    <span
                      className={`${styles.status} ${
                        styles[booking.status.toLowerCase()]
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className={styles.moreButton}
                      title="Booking options"
                    >
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredBookings.length === 0 && (
            <div className={styles.empty}>
              <Ticket size={30} />
              <h3>No bookings found</h3>
              <p>Try another search or status filter.</p>
            </div>
          )}
        </div>

        <div className={styles.tableFooter}>
          <span>Showing {filteredBookings.length} bookings</span>
          <button type="button" disabled>
            <Eye size={15} />
            View details
          </button>
        </div>
      </div>
    </section>
  );
};

export default Bookings;
