import { useEffect, useState } from "react";
import {
  Search,
  CalendarDays,
  MapPin,
  Eye,
  Check,
  X,
  Filter,
  Pencil,
  Trash2,
  RefreshCw,
} from "lucide-react";

import { supabase } from "../../services/supabase/SupabaseClient";
import styles from "./AdminEvent.module.scss";

const AdminEvent = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const pageSize = 8;
  const filters = ["All", "Published", "Pending", "Rejected", "Draft"];

  // LOAD EVENTS
  const fetchEvents = async () => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      const eventList = data ?? [];

      const organizerIds = [
        ...new Set(eventList.map((e) => e.organizer_id).filter(Boolean)),
      ];

      let profiles = [];

      if (organizerIds.length) {
        const { data: profileData, error: profileError } = await supabase
          .from("profiles")
          .select("id, full_name")
          .in("id", organizerIds);

        if (profileError) throw profileError;

        profiles = profileData ?? [];
      }

      setEvents(
        eventList.map((event) => ({
          ...event,
          organizer:
            profiles.find((p) => p.id === event.organizer_id)?.full_name ||
            "Organizer",
        })),
      );
    } catch (err) {
      console.error("Load events error:", err);
      setError(err.message || "Failed to load events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // STATUS
  const getStatus = (status) => {
    if (status === "approved") return "Published";
    if (!status) return "Unknown";

    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  // APPROVE / REJECT
  const handleStatus = async (id, status) => {
    if (updating) return;

    if (!window.confirm(`Change event status to ${status}?`)) return;

    setUpdating(id);
    setError("");
    setSuccess("");

    try {
      const { data, error } = await supabase
        .from("events")
        .update({ status })
        .eq("id", id)
        .eq("status", "pending")
        .select();

      if (error) throw error;

      if (!data?.length) {
        throw new Error(
          "Status not updated. Check event status and Supabase RLS policies.",
        );
      }

      setEvents((prev) =>
        prev.map((event) =>
          event.id === id ? { ...event, ...data[0] } : event,
        ),
      );

      setSelectedEvent(null);
      setSuccess("Event status updated successfully!");
    } catch (err) {
      console.error("Status error:", err);
      setError(err.message || "Failed to update status.");
    } finally {
      setUpdating(null);
    }
  };

  // EDIT EVENT
  const saveEvent = async (e) => {
    e.preventDefault();
    if (!editingEvent || updating) return;

    setUpdating(editingEvent.id);
    setError("");
    setSuccess("");

    try {
      const {
        id,
        title,
        description,
        category,
        event_type,
        event_date,
        start_time,
        venue,
        address,
        price,
        tickets,
        ticket_type,
        image_url,
      } = editingEvent;

      const { data, error } = await supabase
        .from("events")
        .update({
          title: title.trim(),
          description,
          category,
          event_type,
          event_date: event_date || null,
          start_time: start_time || null,
          venue,
          address,
          price: price === "" || price == null ? null : Number(price),
          tickets: tickets === "" || tickets == null ? null : Number(tickets),
          ticket_type,
          image_url,
        })
        .eq("id", id)
        .select();

      if (error) throw error;

      if (!data?.length) {
        throw new Error("Event not updated. Check Supabase RLS policies.");
      }

      setEvents((prev) =>
        prev.map((event) =>
          event.id === id ? { ...event, ...data[0] } : event,
        ),
      );

      setEditingEvent(null);
      setSuccess("Event updated successfully!");
    } catch (err) {
      console.error("Update event error:", err);
      setError(err.message || "Failed to update event.");
    } finally {
      setUpdating(null);
    }
  };

  // DELETE EVENT
  const deleteEvent = async (id) => {
    if (updating) return;

    if (!window.confirm("Are you sure you want to delete this event?")) {
      return;
    }

    setUpdating(id);
    setError("");
    setSuccess("");

    try {
      const { data, error } = await supabase
        .from("events")
        .delete()
        .eq("id", id)
        .select("id");

      if (error) throw error;

      if (!data?.length) {
        throw new Error("Event not deleted. Check Supabase RLS policies.");
      }

      setEvents((prev) => prev.filter((event) => event.id !== id));

      setSelectedEvent(null);
      setSuccess("Event deleted successfully!");
    } catch (err) {
      console.error("Delete event error:", err);
      setError(err.message || "Failed to delete event.");
    } finally {
      setUpdating(null);
    }
  };

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // SEARCH + FILTER + SORT
  const filteredEvents = events
    .filter((event) => {
      const query = search.trim().toLowerCase();

      const matchesSearch = [
        event.title,
        event.organizer,
        event.category,
        event.venue,
      ].some((value) => (value || "").toLowerCase().includes(query));

      const matchesStatus =
        activeFilter === "All" || getStatus(event.status) === activeFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sort) {
        case "oldest":
          return new Date(a.created_at || 0) - new Date(b.created_at || 0);

        case "az":
          return (a.title || "").localeCompare(b.title || "");

        case "price":
          return Number(a.price || 0) - Number(b.price || 0);

        case "date":
          return (a.event_date || "").localeCompare(b.event_date || "");

        default:
          return new Date(b.created_at || 0) - new Date(a.created_at || 0);
      }
    });

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const visibleEvents = filteredEvents.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const updateField = (field, value) => {
    setEditingEvent((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section className={styles.eventsPage}>
      <div className={styles.pageHeader}>
        <div>
          <span className={styles.eyebrow}>MANAGEMENT</span>
          <h1>Events Management</h1>
          <p>Review, monitor and manage all platform events.</p>
        </div>

        <button
          type="button"
          className={styles.totalBadge}
          onClick={fetchEvents}
          disabled={loading || !!updating}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      {success && (
        <p className={styles.success} role="status">
          {success}
        </p>
      )}

      {/* STATISTICS */}
      <div className={styles.stats}>
        {[
          ["Total Events", events.length],
          ["Published", events.filter((e) => e.status === "approved").length],
          [
            "Pending Review",
            events.filter((e) => e.status === "pending").length,
          ],
          ["Rejected", events.filter((e) => e.status === "rejected").length],
        ].map(([label, value]) => (
          <div className={styles.statCard} key={label}>
            <span>{label}</span>
            <strong>{loading ? "..." : value}</strong>
          </div>
        ))}
      </div>

      {/* TOOLBAR */}
      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={18} />
          <input
            placeholder="Search events or organizers..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <select
          className={styles.sortSelect}
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="az">Name A–Z</option>
          <option value="price">Price: Low to High</option>
          <option value="date">Event date</option>
        </select>

        <div className={styles.filterBox}>
          <Filter size={17} />

          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              className={activeFilter === filter ? styles.selectedFilter : ""}
              onClick={() => {
                setActiveFilter(filter);
                setPage(1);
              }}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* TABLE */}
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
              {!loading &&
                visibleEvents.map((event) => (
                  <tr key={event.id}>
                    <td>
                      <div className={styles.eventInfo}>
                        {event.image_url ? (
                          <img src={event.image_url} alt={event.title} />
                        ) : (
                          <div className={styles.imagePlaceholder}>
                            <CalendarDays size={20} />
                          </div>
                        )}

                        <div>
                          <strong>{event.title}</strong>
                          <small>{event.category || "—"}</small>
                        </div>
                      </div>
                    </td>

                    <td>{event.organizer}</td>
                    <td>{formatDate(event.event_date)}</td>

                    <td>
                      <span className={styles.location}>
                        <MapPin size={14} />
                        {event.venue || "—"}
                      </span>
                    </td>

                    <td>{event.tickets ?? "—"}</td>

                    <td>
                      <span
                        className={`${styles.status} ${
                          styles[getStatus(event.status).toLowerCase()] || ""
                        }`}
                      >
                        {getStatus(event.status)}
                      </span>
                    </td>

                    <td>
                      <div className={styles.actions}>
                        <button
                          type="button"
                          title="View"
                          disabled={!!updating}
                          onClick={() => {
                            setError("");
                            setSuccess("");
                            setSelectedEvent(event);
                          }}
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          type="button"
                          title="Edit"
                          disabled={!!updating}
                          onClick={() => {
                            setError("");
                            setSuccess("");
                            setEditingEvent({ ...event });
                          }}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          title="Delete"
                          className={styles.rejectBtn}
                          disabled={!!updating}
                          onClick={() => deleteEvent(event.id)}
                        >
                          <Trash2 size={16} />
                        </button>

                        {event.status === "pending" && (
                          <>
                            <button
                              type="button"
                              title="Approve"
                              className={styles.approveBtn}
                              disabled={!!updating}
                              onClick={() => handleStatus(event.id, "approved")}
                            >
                              <Check size={16} />
                            </button>

                            <button
                              type="button"
                              title="Reject"
                              className={styles.rejectBtn}
                              disabled={!!updating}
                              onClick={() => handleStatus(event.id, "rejected")}
                            >
                              <X size={16} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>

          {loading ? (
            <div className={styles.emptyState}>Loading events...</div>
          ) : filteredEvents.length === 0 ? (
            <div className={styles.emptyState}>No events found.</div>
          ) : null}
        </div>

        <div className={styles.tableFooter}>
          <span>
            Showing {visibleEvents.length} of {filteredEvents.length} events
          </span>

          <div className={styles.actions}>
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
            >
              Prev
            </button>

            <span>
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* VIEW MODAL */}
      {selectedEvent && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal} role="dialog" aria-modal="true">
            <button
              type="button"
              className={styles.closeButton}
              disabled={!!updating}
              onClick={() => setSelectedEvent(null)}
            >
              <X size={20} />
            </button>

            <h2>{selectedEvent.title}</h2>

            {selectedEvent.image_url && (
              <img
                className={styles.modalImage}
                src={selectedEvent.image_url}
                alt={selectedEvent.title}
              />
            )}

            <p>{selectedEvent.description || "No description"}</p>
            <p>Organizer: {selectedEvent.organizer}</p>
            <p>Category: {selectedEvent.category || "—"}</p>
            <p>Type: {selectedEvent.event_type || "—"}</p>
            <p>Date: {formatDate(selectedEvent.event_date)}</p>
            <p>Time: {selectedEvent.start_time || "—"}</p>
            <p>Venue: {selectedEvent.venue || "—"}</p>
            <p>Address: {selectedEvent.address || "—"}</p>
            <p>Price: {selectedEvent.price ?? "—"} сом</p>
            <p>Tickets: {selectedEvent.tickets ?? "—"}</p>
            <p>Ticket type: {selectedEvent.ticket_type || "—"}</p>
            <p>Status: {getStatus(selectedEvent.status)}</p>

            {error && <p className={styles.error}>{error}</p>}

            {selectedEvent.status === "pending" && (
              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.approveBtn}
                  disabled={!!updating}
                  onClick={() => handleStatus(selectedEvent.id, "approved")}
                >
                  <Check size={16} /> Approve
                </button>

                <button
                  type="button"
                  className={styles.rejectBtn}
                  disabled={!!updating}
                  onClick={() => handleStatus(selectedEvent.id, "rejected")}
                >
                  <X size={16} /> Reject
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editingEvent && (
        <div className={styles.modalOverlay}>
          <form
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            onSubmit={saveEvent}
          >
            <button
              type="button"
              className={styles.closeButton}
              disabled={!!updating}
              onClick={() => setEditingEvent(null)}
            >
              <X size={20} />
            </button>

            <h2>Edit Event</h2>

            <div className={styles.editForm}>
              {[
                ["title", "Title", "text"],
                ["category", "Category", "text"],
                ["event_type", "Event type", "text"],
                ["event_date", "Event date", "date"],
                ["start_time", "Start time", "time"],
                ["venue", "Venue", "text"],
                ["address", "Address", "text"],
                ["price", "Price", "number"],
                ["tickets", "Tickets", "number"],
                ["ticket_type", "Ticket type", "text"],
                ["image_url", "Image URL", "text"],
              ].map(([field, label, type]) => (
                <label key={field}>
                  {label}
                  <input
                    type={type}
                    min={type === "number" ? 0 : undefined}
                    step={field === "price" ? "any" : undefined}
                    required={field === "title"}
                    value={editingEvent[field] ?? ""}
                    onChange={(e) => updateField(field, e.target.value)}
                  />
                </label>
              ))}

              <label>
                Description
                <textarea
                  value={editingEvent.description ?? ""}
                  onChange={(e) => updateField("description", e.target.value)}
                />
              </label>
            </div>

            {error && <p className={styles.error}>{error}</p>}

            <div className={styles.actions}>
              <button
                type="button"
                disabled={!!updating}
                onClick={() => setEditingEvent(null)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className={styles.approveBtn}
                disabled={!!updating}
              >
                {updating ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};

export default AdminEvent;
