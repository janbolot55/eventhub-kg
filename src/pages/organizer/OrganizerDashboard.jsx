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

import styles from "./OrganizerDashboard.module.scss";

const stats = [
  {
    title: "Total Events",
    value: "12",
    change: "+2 this month",
    icon: CalendarDays,
    color: "purple",
  },
  {
    title: "Tickets Sold",
    value: "1,284",
    change: "+18.6% this month",
    icon: Ticket,
    color: "blue",
  },
  {
    title: "Total Revenue",
    value: "485,200 сом",
    change: "+12.4% this month",
    icon: Wallet,
    color: "orange",
  },
  {
    title: "Total Attendees",
    value: "956",
    change: "+8.2% this month",
    icon: Users,
    color: "green",
  },
];

const events = [
  {
    id: 1,
    title: "Mountain Music Festival",
    date: "Dec 20, 2026",
    location: "Bishkek",
    sold: 320,
    capacity: 500,
    status: "Published",
    image: "/images/event-1.jpg",
  },
  {
    id: 2,
    title: "Night of Champions",
    date: "Dec 24, 2026",
    location: "Bishkek Arena",
    sold: 180,
    capacity: 300,
    status: "Published",
    image: "/images/event-2.jpg",
  },
  {
    id: 3,
    title: "Art Space Exhibition",
    date: "Dec 28, 2026",
    location: "Bishkek",
    sold: 45,
    capacity: 200,
    status: "Draft",
    image: "/images/event-3.jpg",
  },
];

const bookings = [
  {
    name: "Alex Morgan",
    event: "Mountain Music Festival",
    date: "Dec 14, 2026",
    tickets: 2,
    amount: "3,000 сом",
    initials: "AM",
  },
  {
    name: "Sarah Johnson",
    event: "Night of Champions",
    date: "Dec 14, 2026",
    tickets: 1,
    amount: "800 сом",
    initials: "SJ",
  },
  {
    name: "Daniel Smith",
    event: "Art Space Exhibition",
    date: "Dec 13, 2026",
    tickets: 3,
    amount: "1,500 сом",
    initials: "DS",
  },
];

const OrganizerDashboard = () => {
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

        <section className={styles.statsGrid}>
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <article className={styles.statCard} key={stat.title}>
                <div className={styles.statTop}>
                  <span>{stat.title}</span>
                  <span className={`${styles.statIcon} ${styles[stat.color]}`}>
                    <Icon size={20} />
                  </span>
                </div>

                <strong className={styles.statValue}>{stat.value}</strong>

                <div className={styles.statChange}>
                  <TrendingUp size={14} />
                  {stat.change}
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
              {events.map((event) => {
                const percentage = Math.min(
                  (event.sold / event.capacity) * 100,
                  100,
                );

                return (
                  <article className={styles.eventRow} key={event.id}>
                    <img src={event.image} alt={event.title} />

                    <div className={styles.eventDetails}>
                      <h3>{event.title}</h3>

                      <div className={styles.eventMeta}>
                        <span>
                          <CalendarDays size={14} /> {event.date}
                        </span>
                        <span>
                          <MapPin size={14} /> {event.location}
                        </span>
                      </div>

                      <div className={styles.progressInfo}>
                        <span>
                          {event.sold} / {event.capacity} tickets sold
                        </span>
                        <strong>{Math.round(percentage)}%</strong>
                      </div>

                      <div className={styles.progressTrack}>
                        <span style={{ width: `${percentage}%` }} />
                      </div>
                    </div>

                    <div className={styles.eventActions}>
                      <span
                        className={`${styles.status} ${
                          event.status === "Published"
                            ? styles.published
                            : styles.draft
                        }`}
                      >
                        {event.status}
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
                  <tr key={booking.name}>
                    <td>
                      <div className={styles.customer}>
                        <span>{booking.initials}</span>
                        <strong>{booking.name}</strong>
                      </div>
                    </td>
                    <td>{booking.event}</td>
                    <td>{booking.date}</td>
                    <td>{booking.tickets}</td>
                    <td className={styles.amount}>{booking.amount}</td>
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
          </div>
        </section>

        <footer className={styles.dashboardFooter}>
          <span>EventHub KG Organizer Workspace</span>
          <span>
            <Clock3 size={13} /> Dashboard overview
          </span>
        </footer>
      </div>
    </main>
  );
};

export default OrganizerDashboard;
