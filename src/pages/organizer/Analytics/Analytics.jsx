import {
  TrendingUp,
  Ticket,
  Wallet,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  CalendarDays,
  Download,
} from "lucide-react";
import styles from "./Analytics.module.scss";

const monthlyData = [
  { month: "Jan", revenue: 35, tickets: 28 },
  { month: "Feb", revenue: 48, tickets: 38 },
  { month: "Mar", revenue: 40, tickets: 32 },
  { month: "Apr", revenue: 65, tickets: 52 },
  { month: "May", revenue: 55, tickets: 45 },
  { month: "Jun", revenue: 78, tickets: 64 },
  { month: "Jul", revenue: 68, tickets: 55 },
  { month: "Aug", revenue: 90, tickets: 76 },
  { month: "Sep", revenue: 72, tickets: 60 },
  { month: "Oct", revenue: 100, tickets: 85 },
  { month: "Nov", revenue: 84, tickets: 70 },
  { month: "Dec", revenue: 95, tickets: 80 },
];

const eventPerformance = [
  {
    name: "Mountain Music Festival",
    category: "Music",
    tickets: 1250,
    revenue: "625,000",
    percentage: 92,
  },
  {
    name: "Night of Champions",
    category: "Sports",
    tickets: 840,
    revenue: "420,000",
    percentage: 75,
  },
  {
    name: "Art Space Exhibition",
    category: "Art & Culture",
    tickets: 560,
    revenue: "168,000",
    percentage: 48,
  },
];

const ticketTypes = [
  { name: "Regular", percentage: 55, color: "regular" },
  { name: "VIP", percentage: 30, color: "vip" },
  { name: "Premium", percentage: 15, color: "premium" },
];

const Analytics = () => {
  return (
    <section className={styles.analytics}>
      <div className={styles.pageHeader}>
        <div>
          <span className={styles.eyebrow}>ORGANIZER / ANALYTICS</span>
          <h1>Analytics</h1>
          <p>Track your event performance and business growth.</p>
        </div>

        <div className={styles.headerActions}>
          <button className={styles.dateButton}>
            <CalendarDays size={17} />
            Last 12 months
          </button>
          <button className={styles.exportButton}>
            <Download size={17} />
            Export Report
          </button>
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <div className={styles.statTop}>
            <span>Total Revenue</span>
            <div className={styles.statIcon}>
              <Wallet size={20} />
            </div>
          </div>
          <h2>1,213,000 сом</h2>
          <div className={styles.statChange}>
            <ArrowUpRight size={15} />
            <strong>12.8%</strong>
            <span>vs previous period</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statTop}>
            <span>Tickets Sold</span>
            <div className={`${styles.statIcon} ${styles.blue}`}>
              <Ticket size={20} />
            </div>
          </div>
          <h2>2,650</h2>
          <div className={styles.statChange}>
            <ArrowUpRight size={15} />
            <strong>8.4%</strong>
            <span>vs previous period</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statTop}>
            <span>Total Attendees</span>
            <div className={`${styles.statIcon} ${styles.green}`}>
              <Users size={20} />
            </div>
          </div>
          <h2>2,420</h2>
          <div className={styles.statChange}>
            <ArrowUpRight size={15} />
            <strong>10.2%</strong>
            <span>vs previous period</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statTop}>
            <span>Conversion Rate</span>
            <div className={`${styles.statIcon} ${styles.orange}`}>
              <TrendingUp size={20} />
            </div>
          </div>
          <h2>68.5%</h2>
          <div className={styles.statChangeNegative}>
            <ArrowDownRight size={15} />
            <strong>2.1%</strong>
            <span>vs previous period</span>
          </div>
        </div>
      </div>

      <div className={styles.mainGrid}>
        <div className={styles.chartCard}>
          <div className={styles.cardHeader}>
            <div>
              <h2>Revenue Overview</h2>
              <p>Monthly revenue performance</p>
            </div>
            <div className={styles.legend}>
              <span>
                <i className={styles.legendRevenue} /> Revenue
              </span>
              <span>
                <i className={styles.legendTickets} /> Tickets
              </span>
            </div>
          </div>

          <div className={styles.chart}>
            <div className={styles.yAxis}>
              <span>100%</span>
              <span>75%</span>
              <span>50%</span>
              <span>25%</span>
              <span>0%</span>
            </div>

            <div className={styles.chartArea}>
              <div className={styles.gridLines}>
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className={styles.bars}>
                {monthlyData.map((item) => (
                  <div className={styles.barGroup} key={item.month}>
                    <div className={styles.barPair}>
                      <div
                        className={styles.revenueBar}
                        style={{ height: `${item.revenue}%` }}
                        title={`Revenue: ${item.revenue}%`}
                      />
                      <div
                        className={styles.ticketBar}
                        style={{ height: `${item.tickets}%` }}
                        title={`Tickets: ${item.tickets}%`}
                      />
                    </div>
                    <span>{item.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.ticketCard}>
          <div className={styles.cardHeader}>
            <div>
              <h2>Ticket Sales</h2>
              <p>Sales by ticket category</p>
            </div>
          </div>

          <div className={styles.donutWrapper}>
            <div className={styles.donut}>
              <div className={styles.donutCenter}>
                <strong>2,650</strong>
                <span>Tickets sold</span>
              </div>
            </div>
          </div>

          <div className={styles.ticketLegend}>
            {ticketTypes.map((item) => (
              <div className={styles.ticketLegendItem} key={item.name}>
                <div>
                  <i className={styles[item.color]} />
                  <span>{item.name}</span>
                </div>
                <strong>{item.percentage}%</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.performanceCard}>
        <div className={styles.cardHeader}>
          <div>
            <h2>Event Performance</h2>
            <p>Compare your event results.</p>
          </div>
          <span className={styles.eventsBadge}>3 Events</span>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>EVENT NAME</th>
                <th>TICKETS SOLD</th>
                <th>REVENUE</th>
                <th>SALES PERFORMANCE</th>
              </tr>
            </thead>
            <tbody>
              {eventPerformance.map((event) => (
                <tr key={event.name}>
                  <td>
                    <div className={styles.eventName}>
                      <strong>{event.name}</strong>
                      <span>{event.category}</span>
                    </div>
                  </td>
                  <td>{event.tickets.toLocaleString("en-US")}</td>
                  <td className={styles.revenue}>{event.revenue} сом</td>
                  <td>
                    <div className={styles.progressWrapper}>
                      <div className={styles.progressTrack}>
                        <div
                          className={styles.progressBar}
                          style={{ width: `${event.percentage}%` }}
                        />
                      </div>
                      <span>{event.percentage}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Analytics;
