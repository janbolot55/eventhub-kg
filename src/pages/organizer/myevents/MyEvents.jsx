import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  CalendarDays,
  MapPin,
  Ticket,
  Eye,
  Pencil,
  Trash2,
  X,
  Save,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useMain } from "../../../app/provider/MainProvider";
import { supabase } from "../../../pages/services/supabase/SupabaseClient";

import styles from "./MyEvents.module.scss";

const MyEvents = () => {
  const { user } = useMain();

  const [events, setEvents] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const filters = ["All", "Approved", "Pending", "Draft", "Rejected"];

  // Load organizer events
  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    const loadEvents = async () => {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("organizer_id", user.id)
        .order("created_at", { ascending: false });

      if (cancelled) return;

      if (error) {
        setError(error.message);
      } else {
        setEvents(data || []);
      }

      setLoading(false);
    };

    loadEvents();

    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  // Search and filters
  const filteredEvents = events.filter((event) => {
    const matchesFilter =
      activeFilter === "All" ||
      event.status?.toLowerCase() === activeFilter.toLowerCase();

    const matchesSearch = event.title
      ?.toLowerCase()
      .includes(search.trim().toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Statistics
  const approvedCount = events.filter(
    (event) => event.status === "approved",
  ).length;

  const pendingCount = events.filter(
    (event) => event.status === "pending",
  ).length;

  const totalTickets = events.reduce(
    (sum, event) => sum + Number(event.tickets || 0),
    0,
  );

  // Delete event
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event permanently?")) {
      return;
    }

    setError("");

    const { data, error } = await supabase
      .from("events")
      .delete()
      .eq("id", id)
      .eq("organizer_id", user.id)
      .select("id");

    if (error) {
      setError(error.message);
      return;
    }

    if (!data?.length) {
      setError("Unable to delete this event.");
      return;
    }

    setEvents((prev) => prev.filter((event) => event.id !== id));
  };

  // Edit event
  const handleSave = async () => {
    if (!editing || !user?.id || saving) return;

    if (
      !editing.title?.trim() ||
      !editing.event_date ||
      !editing.venue?.trim() ||
      !editing.category ||
      editing.price === "" ||
      !Number.isFinite(Number(editing.price)) ||
      Number(editing.price) < 0 ||
      !Number.isInteger(Number(editing.tickets)) ||
      Number(editing.tickets) < 1
    ) {
      setError("Please check all event fields.");
      return;
    }

    setSaving(true);
    setError("");

    const updates = {
      title: editing.title.trim(),
      category: editing.category,
      event_type: editing.event_type,
      description: editing.description || null,
      event_date: editing.event_date,
      start_time: editing.start_time || null,
      venue: editing.venue.trim(),
      address: editing.address || null,
      price: editing.ticket_type === "Free" ? 0 : Number(editing.price),
      tickets: Number(editing.tickets),
      ticket_type: editing.ticket_type,
      status: editing.status === "draft" ? "draft" : "pending",
    };

    const { data, error } = await supabase
      .from("events")
      .update(updates)
      .eq("id", editing.id)
      .eq("organizer_id", user.id)
      .select()
      .single();

    if (error) {
      setError(error.message);
      setSaving(false);
      return;
    }

    setEvents((prev) =>
      prev.map((event) => (event.id === data.id ? data : event)),
    );

    setEditing(null);
    setSaving(false);
  };

  const changeEdit = (e) => {
    const { name, value } = e.target;

    setEditing((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const formatDate = (date) => {
    if (!date) return "No date";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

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

      {/* Statistics */}
      <div className={styles.stats}>
        <div className={styles.statCard}>
          <span>Total Events</span>
          <h2>{events.length}</h2>
          <small>All your events</small>
        </div>

        <div className={styles.statCard}>
          <span>Approved</span>
          <h2>{approvedCount}</h2>
          <small>Published events</small>
        </div>

        <div className={styles.statCard}>
          <span>Pending</span>
          <h2>{pendingCount}</h2>
          <small>Awaiting review</small>
        </div>

        <div className={styles.statCard}>
          <span>Total Tickets</span>
          <h2>{totalTickets.toLocaleString()}</h2>
          <small>Configured ticket quantity</small>
        </div>
      </div>

      {/* Toolbar */}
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
        </div>
      </div>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      {/* Event list */}
      <div className={styles.eventList}>
        {loading ? (
          <div className={styles.empty}>Loading events...</div>
        ) : filteredEvents.length === 0 ? (
          <div className={styles.empty}>
            <Ticket size={36} />
            <h3>No events found</h3>
            <p>Create an event or change your filters.</p>
          </div>
        ) : (
          filteredEvents.map((event) => (
            <article className={styles.eventCard} key={event.id}>
              <div className={styles.eventImage}>
                {event.image_url ? (
                  <img src={event.image_url} alt={event.title} />
                ) : (
                  <div className={styles.imagePlaceholder}>
                    <Ticket size={30} />
                  </div>
                )}
              </div>

              <div className={styles.eventInfo}>
                <div className={styles.eventTop}>
                  <span className={styles.category}>{event.category}</span>

                  <span
                    className={`${styles.status} ${styles[event.status] || ""}`}
                  >
                    {event.status}
                  </span>
                </div>

                <h3>{event.title}</h3>

                <div className={styles.meta}>
                  <span>
                    <CalendarDays size={15} />
                    {formatDate(event.event_date)}
                  </span>

                  <span>
                    <MapPin size={15} />
                    {event.venue}
                  </span>
                </div>
              </div>

              <div className={styles.eventMetrics}>
                <div>
                  <span>Tickets</span>
                  <strong>{event.tickets || 0}</strong>
                </div>

                <div>
                  <span>Ticket price</span>
                  <strong>{event.price} сом</strong>
                </div>
              </div>

              <div className={styles.actions}>
                {event.status === "approved" && (
                  <Link to={`/events/${event.id}`} title="View event">
                    <Eye size={17} />
                  </Link>
                )}

                <button
                  type="button"
                  title="Edit event"
                  onClick={() => {
                    setError("");
                    setEditing({ ...event });
                  }}
                >
                  <Pencil size={17} />
                </button>

                <button
                  type="button"
                  title="Delete event"
                  onClick={() => handleDelete(event.id)}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Edit modal */}
      {editing && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2>Edit Event</h2>

              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  setEditing(null);
                  setError("");
                }}
              >
                <X size={20} />
              </button>
            </div>

            <label>
              Event title
              <input
                name="title"
                value={editing.title || ""}
                onChange={changeEdit}
              />
            </label>

            <label>
              Category
              <select
                name="category"
                value={editing.category || ""}
                onChange={changeEdit}
              >
                {[
                  "Music",
                  "Sports",
                  "Art & Culture",
                  "Business",
                  "Education",
                  "Technology",
                ].map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>

            <label>
              Description
              <textarea
                name="description"
                value={editing.description || ""}
                onChange={changeEdit}
                rows={4}
              />
            </label>

            <label>
              Event type
              <select
                name="event_type"
                value={editing.event_type || "In-person"}
                onChange={changeEdit}
              >
                <option>In-person</option>
                <option>Online</option>
                <option>Hybrid</option>
              </select>
            </label>

            <label>
              Event date
              <input
                type="date"
                name="event_date"
                value={editing.event_date || ""}
                onChange={changeEdit}
              />
            </label>

            <label>
              Start time
              <input
                type="time"
                name="start_time"
                value={editing.start_time?.slice(0, 5) || ""}
                onChange={changeEdit}
              />
            </label>

            <label>
              Venue
              <input
                name="venue"
                value={editing.venue || ""}
                onChange={changeEdit}
              />
            </label>

            <label>
              Address
              <input
                name="address"
                value={editing.address || ""}
                onChange={changeEdit}
              />
            </label>

            <label>
              Ticket type
              <select
                name="ticket_type"
                value={editing.ticket_type || "Standard"}
                onChange={changeEdit}
              >
                <option>Standard</option>
                <option>VIP</option>
                <option>Free</option>
              </select>
            </label>

            <label>
              Price
              <input
                type="number"
                min="0"
                name="price"
                disabled={editing.ticket_type === "Free"}
                value={editing.price ?? ""}
                onChange={changeEdit}
              />
            </label>

            <label>
              Tickets
              <input
                type="number"
                min="1"
                name="tickets"
                value={editing.tickets ?? ""}
                onChange={changeEdit}
              />
            </label>

            {error && <p className={styles.error}>{error}</p>}

            <button
              type="button"
              className={styles.createBtn}
              disabled={saving}
              onClick={handleSave}
            >
              <Save size={17} />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default MyEvents;
