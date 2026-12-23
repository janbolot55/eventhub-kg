import { useState } from "react";
import {
  Search,
  Users,
  Ticket,
  CheckCircle2,
  Clock3,
  Download,
  MoreHorizontal,
} from "lucide-react";
import styles from "./Attendees.module.scss";

const attendeesData = [
  {
    id: 1,
    name: "Alex Morgan",
    email: "alex.morgan@email.com",
    event: "Mountain Music Festival",
    ticketId: "EVT-00124",
    ticketType: "VIP",
    status: "Checked In",
  },
  {
    id: 2,
    name: "Sophia Wilson",
    email: "sophia.w@email.com",
    event: "Night of Champions",
    ticketId: "EVT-00125",
    ticketType: "Regular",
    status: "Not Checked In",
  },
  {
    id: 3,
    name: "Daniel Smith",
    email: "daniel.s@email.com",
    event: "Art Space Exhibition",
    ticketId: "EVT-00126",
    ticketType: "Premium",
    status: "Checked In",
  },
  {
    id: 4,
    name: "Emily Johnson",
    email: "emily.j@email.com",
    event: "Mountain Music Festival",
    ticketId: "EVT-00127",
    ticketType: "Regular",
    status: "Not Checked In",
  },
  {
    id: 5,
    name: "James Brown",
    email: "james.b@email.com",
    event: "Night of Champions",
    ticketId: "EVT-00128",
    ticketType: "VIP",
    status: "Checked In",
  },
  {
    id: 6,
    name: "Olivia Davis",
    email: "olivia.d@email.com",
    event: "Art Space Exhibition",
    ticketId: "EVT-00129",
    ticketType: "Regular",
    status: "Not Checked In",
  },
];

const Attendees = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredAttendees = attendeesData.filter((attendee) => {
    const matchesSearch =
      attendee.name.toLowerCase().includes(search.toLowerCase()) ||
      attendee.email.toLowerCase().includes(search.toLowerCase()) ||
      attendee.ticketId.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || attendee.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const checkedInCount = attendeesData.filter(
    (item) => item.status === "Checked In",
  ).length;

  const notCheckedInCount = attendeesData.length - checkedInCount;

  return (
    <section className={styles.attendees}>
      <div className={styles.pageHeader}>
        <div>
          <span className={styles.eyebrow}>ORGANIZER / ATTENDEES</span>
          <h1>Attendees</h1>
          <p>Manage and track people attending your events.</p>
        </div>

        <button className={styles.exportButton}>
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
            <h2>{attendeesData.length}</h2>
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
            <h2>3</h2>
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
              placeholder="Search by name, email or ticket ID..."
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

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ATTENDEE</th>
                <th>EVENT</th>
                <th>TICKET ID</th>
                <th>TICKET TYPE</th>
                <th>CHECK-IN STATUS</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {filteredAttendees.map((attendee) => (
                <tr key={attendee.id}>
                  <td>
                    <div className={styles.person}>
                      <div className={styles.avatar}>
                        {attendee.name.charAt(0)}
                      </div>
                      <div>
                        <strong>{attendee.name}</strong>
                        <span>{attendee.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>{attendee.event}</td>
                  <td className={styles.ticketId}>{attendee.ticketId}</td>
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
                    <button
                      className={styles.moreButton}
                      aria-label={`Actions for ${attendee.name}`}
                    >
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredAttendees.length === 0 && (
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
