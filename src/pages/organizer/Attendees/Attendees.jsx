import { useEffect, useState } from "react";
import {
  Search,
  Users,
  Ticket,
  CheckCircle2,
  Clock3,
  Download,
} from "lucide-react";

import { supabase } from "../../../pages/services/supabase/SupabaseClient";
import styles from "./Attendees.module.scss";

const Attendees = () => {
  const [attendees, setAttendees] = useState([]);
  const [eventsCount, setEventsCount] = useState(0);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [checkingId, setCheckingId] = useState(null);

  // Получение участников
  useEffect(() => {
    const fetchAttendees = async () => {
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

        // Получаем мероприятия организатора
        const { data: events, error: eventsError } = await supabase
          .from("events")
          .select("id, title, ticket_type")
          .eq("organizer_id", user.id);

        if (eventsError) throw eventsError;

        setEventsCount(events.length);

        if (events.length === 0) {
          setAttendees([]);
          return;
        }

        const eventIds = events.map((event) => event.id);

        // Получаем оплаченные бронирования
        const { data: bookings, error: bookingsError } = await supabase
          .from("bookings")
          .select("*")
          .in("event_id", eventIds)
          .eq("payment_status", "paid")
          .order("created_at", { ascending: false });

        if (bookingsError) throw bookingsError;

        // Получаем профили участников
        const userIds = [...new Set(bookings.map((item) => item.user_id))];

        let profiles = [];

        if (userIds.length > 0) {
          const { data, error: profilesError } = await supabase
            .from("profiles")
            .select("id, full_name")
            .in("id", userIds);

          if (profilesError) throw profilesError;

          profiles = data;
        }

        // Объединяем данные
        const formattedAttendees = bookings.map((booking) => {
          const profile = profiles.find((item) => item.id === booking.user_id);

          const event = events.find((item) => item.id === booking.event_id);

          return {
            id: booking.id,
            name: profile?.full_name || "Participant",
            event: event?.title || "Unknown event",
            ticketId: booking.id,
            ticketType: event?.ticket_type || "Regular",
            ticketCount: booking.ticket_count,
            status:
              booking.check_in_status === "checked_in"
                ? "Checked In"
                : "Not Checked In",
          };
        });

        setAttendees(formattedAttendees);
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to load attendees.");
      } finally {
        setLoading(false);
      }
    };

    fetchAttendees();
  }, []);

  // Check-in
  const handleCheckIn = async (id) => {
    try {
      setCheckingId(id);
      setError("");

      const { data, error } = await supabase
        .from("bookings")
        .update({
          check_in_status: "checked_in",
        })
        .eq("id", id)
        .eq("check_in_status", "pending")
        .select("id")
        .single();

      if (error) throw error;

      if (data) {
        setAttendees((previous) =>
          previous.map((item) =>
            item.id === id ? { ...item, status: "Checked In" } : item,
          ),
        );
      }
    } catch (err) {
      console.error(err);
      setError("Check-in failed: " + err.message);
    } finally {
      setCheckingId(null);
    }
  };

  // Поиск и фильтрация
  const filteredAttendees = attendees.filter((attendee) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      attendee.name.toLowerCase().includes(query) ||
      attendee.ticketId.toLowerCase().includes(query) ||
      attendee.event.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" || attendee.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Статистика
  const checkedInCount = attendees.filter(
    (item) => item.status === "Checked In",
  ).length;

  const notCheckedInCount = attendees.length - checkedInCount;

  // Экспорт CSV
  const exportCSV = () => {
    const rows = [
      ["Name", "Event", "Booking ID", "Ticket Type", "Ticket Count", "Status"],
      ...filteredAttendees.map((item) => [
        item.name,
        item.event,
        item.ticketId,
        item.ticketType,
        item.ticketCount,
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
    link.download = "eventhub-attendees.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <section className={styles.attendees}>
      <div className={styles.pageHeader}>
        <div>
          <span className={styles.eyebrow}>ORGANIZER / ATTENDEES</span>

          <h1>Attendees</h1>

          <p>Manage and track people attending your events.</p>
        </div>

        <button
          className={styles.exportButton}
          onClick={exportCSV}
          disabled={loading || filteredAttendees.length === 0}
        >
          <Download size={18} />
          Export List
        </button>
      </div>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <Users size={21} />
          </div>

          <div>
            <span>Total Attendees</span>
            <h2>{attendees.length}</h2>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.green}`}>
            <CheckCircle2 size={21} />
          </div>

          <div>
            <span>Checked In</span>
            <h2>{checkedInCount}</h2>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.orange}`}>
            <Clock3 size={21} />
          </div>

          <div>
            <span>Not Checked In</span>
            <h2>{notCheckedInCount}</h2>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={`${styles.statIcon} ${styles.purple}`}>
            <Ticket size={21} />
          </div>

          <div>
            <span>Events</span>
            <h2>{eventsCount}</h2>
          </div>
        </div>
      </div>

      <div className={styles.contentCard}>
        <div className={styles.contentHeader}>
          <div>
            <h2>Attendee List</h2>
            <p>View and manage your event participants.</p>
          </div>

          <span className={styles.totalBadge}>
            {filteredAttendees.length} attendees
          </span>
        </div>

        <div className={styles.filters}>
          <div className={styles.searchBox}>
            <Search size={18} />

            <input
              type="text"
              placeholder="Search by name, event or ticket ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All statuses</option>
            <option value="Checked In">Checked In</option>
            <option value="Not Checked In">Not Checked In</option>
          </select>
        </div>

        {error && <p style={{ color: "#ef4444", padding: "12px" }}>{error}</p>}

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ATTENDEE</th>
                <th>EVENT</th>
                <th>TICKET ID</th>
                <th>TICKET TYPE</th>
                <th>CHECK-IN STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td colSpan="6" className={styles.emptyState}>
                    Loading attendees...
                  </td>
                </tr>
              )}

              {!loading &&
                filteredAttendees.map((attendee) => (
                  <tr key={attendee.id}>
                    <td>
                      <div className={styles.person}>
                        <div className={styles.avatar}>
                          {attendee.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <strong>{attendee.name}</strong>
                          <span>Tickets: {attendee.ticketCount}</span>
                        </div>
                      </div>
                    </td>

                    <td>{attendee.event}</td>

                    <td className={styles.ticketId} title={attendee.ticketId}>
                      {attendee.ticketId.slice(0, 8)}
                    </td>

                    <td>
                      <span className={styles.ticketType}>
                        {attendee.ticketType}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`${styles.status} ${
                          attendee.status === "Checked In"
                            ? styles.checked
                            : styles.pending
                        }`}
                      >
                        {attendee.status === "Checked In" ? (
                          <CheckCircle2 size={14} />
                        ) : (
                          <Clock3 size={14} />
                        )}

                        {attendee.status}
                      </span>
                    </td>

                    <td>
                      {attendee.status === "Not Checked In" ? (
                        <button
                          className={styles.moreButton}
                          disabled={checkingId !== null}
                          onClick={() => handleCheckIn(attendee.id)}
                        >
                          {checkingId === attendee.id ? "Wait..." : "Check-in"}
                        </button>
                      ) : (
                        <CheckCircle2 size={20} color="#22c55e" />
                      )}
                    </td>
                  </tr>
                ))}

              {!loading && filteredAttendees.length === 0 && (
                <tr>
                  <td colSpan="6" className={styles.emptyState}>
                    No attendees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Attendees;
