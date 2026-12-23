import { useState } from "react";
import {
  Plus,
  Search,
  SlidersHorizontal,
  CalendarDays,
  MapPin,
  Ticket,
  MoreVertical,
  Eye,
  Pencil,
  Trash2,
  TrendingUp,
} from "lucide-react";

import { Link } from "react-router-dom";
import styles from "./MyEvents.module.scss";

const eventsData = [
  {
    id: 1,
    title: "Mountain Music Festival",
    category: "Music",
    date: "August 24, 2026",
    location: "Chunkurchak, Bishkek",
    image: "/images/event-1.jpg",
    status: "Published",
    sold: 850,
    capacity: 1200,
    revenue: "425,000",
  },
  {
    id: 2,
    title: "Night of Champions",
    category: "Sports",
    date: "September 12, 2026",
    location: "Bishkek Arena",
    image: "/images/event-2.jpg",
    status: "Published",
    sold: 420,
    capacity: 800,
    revenue: "210,000",
  },
  {
    id: 3,
    title: "Art Space Exhibition",
    category: "Art & Culture",
    date: "October 05, 2026",
    location: "Ololo Art Studio",
    image: "/images/event-3.jpg",
    status: "Draft",
    sold: 0,
    capacity: 300,
    revenue: "0",
  },
];

const MyEvents = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filters = ["All", "Published", "Draft", "Completed"];

  const filteredEvents = eventsData.filter((event) => {
    const matchesFilter =
      activeFilter === "All" || event.status === activeFilter;

    const matchesSearch = event.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <div>
          <span className={styles.eyebrow}>EVENT MANAGEMENT</span>
          <h1>My Events</h1>
          <p>Manage and track all your events in one place.</p>
        </div>

        <Link to="/organizer/events/create" className={styles.createBtn}>
          <Plus size={18} />
          Create Event
        </Link>
      </div>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <span>Total Events</span>
          <h2>12</h2>
          <small>All your events</small>
        </div>

        <div className={styles.statCard}>
          <span>Published</span>
          <h2>8</h2>
          <small>Currently active</small>
        </div>

        <div className={styles.statCard}>
          <span>Tickets Sold</span>
          <h2>1,270</h2>
          <small>Across all events</small>
        </div>

        <div className={styles.statCard}>
          <span>Total Revenue</span>
          <h2>
            635K <small>сом</small>
          </h2>
          <small>
            <TrendingUp size={13} /> Revenue overview
          </small>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.filters}>
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? styles.active : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className={styles.tools}>
          <div className={styles.search}>
            <Search size={18} />
            <input
              type="text"
              placeholder="Search events..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button className={styles.filterBtn}>
            <SlidersHorizontal size={17} />
            Filter
          </button>
        </div>
      </div>

      <div className={styles.eventList}>
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <article className={styles.eventCard} key={event.id}>
              <div className={styles.eventImage}>
                <img src={event.image} alt={event.title} />
              </div>

              <div className={styles.eventInfo}>
                <div className={styles.eventTop}>
                  <span className={styles.category}>{event.category}</span>

                  <span
                    className={`${styles.status} ${
                      styles[event.status.toLowerCase()]
                    }`}
                  >
                    {event.status}
                  </span>
                </div>

                <h3>{event.title}</h3>

                <div className={styles.meta}>
                  <span>
                    <CalendarDays size={15} />
                    {event.date}
                  </span>

                  <span>
                    <MapPin size={15} />
                    {event.location}
                  </span>
                </div>
              </div>

              <div className={styles.eventMetrics}>
                <div>
                  <span>Tickets sold</span>
                  <strong>
                    {event.sold} / {event.capacity}
                  </strong>
                  <div className={styles.progress}>
                    <span
                      style={{
                        width: `${(event.sold / event.capacity) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <span>Revenue</span>
                  <strong>{event.revenue} сом</strong>
                </div>
              </div>

              <div className={styles.actions}>
                <Link to={`/events/${event.id}`} title="View event">
                  <Eye size={17} />
                </Link>

                <button type="button" title="Edit event">
                  <Pencil size={17} />
                </button>

                <button type="button" title="More options">
                  <MoreVertical size={18} />
                </button>
              </div>
            </article>
          ))
        ) : (
          <div className={styles.empty}>
            <Ticket size={36} />
            <h3>No events found</h3>
            <p>Try changing your search or selected filter.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyEvents;
