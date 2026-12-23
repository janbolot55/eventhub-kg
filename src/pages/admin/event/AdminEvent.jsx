import { useState } from "react";
import {
  Search,
  CalendarDays,
  MapPin,
  MoreHorizontal,
  Eye,
  Trash2,
  Check,
  X,
  Filter,
} from "lucide-react";

import styles from "./AdminEvent.module.scss";

const eventsData = [
  {
    id: 1,
    title: "Mountain Music Festival",
    organizer: "Event Pro KG",
    category: "Music",
    date: "Dec 24, 2026",
    location: "Bishkek",
    tickets: 1240,
    status: "Published",
    image: "/images/event-1.jpg",
  },
  {
    id: 2,
    title: "Night of Champions",
    organizer: "Sport Arena",
    category: "Sports",
    date: "Dec 28, 2026",
    location: "Osh",
    tickets: 850,
    status: "Pending",
    image: "/images/event-2.jpg",
  },
  {
    id: 3,
    title: "Art Space Exhibition",
    organizer: "Creative Studio",
    category: "Art",
    date: "Jan 05, 2027",
    location: "Bishkek",
    tickets: 320,
    status: "Published",
    image: "/images/event-3.jpg",
  },
  {
    id: 4,
    title: "New Year Concert",
    organizer: "Bishkek Events",
    category: "Concert",
    date: "Dec 31, 2026",
    location: "Bishkek",
    tickets: 0,
    status: "Rejected",
    image: "/images/event-1.jpg",
  },
];

const AdminEvent = () => {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Published", "Pending", "Rejected"];

  const filteredEvents = eventsData.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.organizer.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      activeFilter === "All" || event.status === activeFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <section className={styles.eventsPage}>
      <div className={styles.pageHeader}>
        <div>
          <span className={styles.eyebrow}>MANAGEMENT</span>
          <h1>Events Management</h1>
          <p>Review, monitor and manage all platform events.</p>
        </div>

        <div className={styles.totalBadge}>
          <CalendarDays size={17} />
          {eventsData.length} Total Events
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <span>Total Events</span>
          <strong>{eventsData.length}</strong>
        </div>

        <div className={styles.statCard}>
          <span>Published</span>
          <strong>
            {eventsData.filter((e) => e.status === "Published").length}
          </strong>
        </div>

        <div className={styles.statCard}>
          <span>Pending Review</span>
          <strong>
            {eventsData.filter((e) => e.status === "Pending").length}
          </strong>
        </div>

        <div className={styles.statCard}>
          <span>Rejected</span>
          <strong>
            {eventsData.filter((e) => e.status === "Rejected").length}
          </strong>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={18} />
          <input
            type="text"
            placeholder="Search events or organizers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.filterBox}>
          <Filter size={17} />

          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              className={activeFilter === filter ? styles.selectedFilter : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.tablePanel}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>EVENT</th>
                <th>ORGANIZER</th>
                <th>DATE</th>
                <th>LOCATION</th>
                <th>TICKETS</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredEvents.map((event) => (
                <tr key={event.id}>
                  <td>
                    <div className={styles.eventInfo}>
                      <img src={event.image} alt={event.title} />
                      <div>
                        <strong>{event.title}</strong>
                        <small>{event.category}</small>
                      </div>
                    </div>
                  </td>

                  <td>{event.organizer}</td>
                  <td>{event.date}</td>

                  <td>
                    <span className={styles.location}>
                      <MapPin size={14} />
                      {event.location}
                    </span>
                  </td>

                  <td>{event.tickets.toLocaleString()}</td>

                  <td>
                    <span
                      className={`${styles.status} ${styles[event.status.toLowerCase()]}`}
                    >
                      {event.status}
                    </span>
                  </td>

                  <td>
                    <div className={styles.actions}>
                      <button type="button" title="View event">
                        <Eye size={16} />
                      </button>

                      {event.status === "Pending" && (
                        <>
                          <button type="button" title="Approve">
                            <Check size={16} />
                          </button>
                          <button type="button" title="Reject">
                            <X size={16} />
                          </button>
                        </>
                      )}

                      <button type="button" title="More actions">
                        <MoreHorizontal size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredEvents.length === 0 && (
            <div className={styles.emptyState}>
              <CalendarDays size={30} />
              <h3>No events found</h3>
              <p>Try another search or status filter.</p>
            </div>
          )}
        </div>

        <div className={styles.tableFooter}>
          Showing {filteredEvents.length} of {eventsData.length} events
        </div>
      </div>
    </section>
  );
};

export default AdminEvent;
