import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Music2,
  Trophy,
  Palette,
  Mic2,
  Sparkles,
  Ticket,
  Heart,
} from "lucide-react";

import { useMain } from "../../app/provider/MainProvider";

import styles from "./Home.module.scss";

const categories = [
  { title: "Music", icon: Music2 },
  { title: "Sports", icon: Trophy },
  { title: "Art & Culture", icon: Palette },
  { title: "Concerts", icon: Mic2 },
];

function formatDate(date) {
  if (!date) return "Date to be announced";

  return new Date(`${date}T12:00:00`)
    .toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    .toUpperCase();
}

const Home = () => {
  const {
    events,
    eventsLoading,
    eventsError,
    fetchEvents,
    toggleFavorite,
    isFavorite,
    changeCategory,
  } = useMain();

  const featuredEvents = events.slice(0, 3);

  return (
    <div className={styles.home}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroGrid} />

        <div className={styles.heroContent}>
          <div className={styles.eyebrow}>
            <Sparkles size={15} />
            <span>YOUR CITY. YOUR MOMENTS.</span>
          </div>

          <h1>
            Discover
            <br />
            <span>Unforgettable</span>
            <br />
            Experiences.
          </h1>

          <p className={styles.heroDescription}>
            Find the best events around Kyrgyzstan. From unforgettable concerts
            to exciting sports and cultural experiences.
          </p>

          <div className={styles.heroActions}>
            <Link to="/events" className={styles.primaryButton}>
              Explore Events
              <ArrowRight size={19} />
            </Link>

            <Link to="/register" className={styles.secondaryButton}>
              Become an Organizer
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className={styles.heroStats}>
            <div>
              <strong>{events.length}</strong>
              <span>Events</span>
            </div>

            <div>
              <strong>4</strong>
              <span>Categories</span>
            </div>

            <div>
              <strong>KG</strong>
              <span>Kyrgyzstan</span>
            </div>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.visualGlow} />

          <div className={styles.heroImage}>
            <div className={styles.imageOverlay} />

            <div className={styles.floatingCard}>
              <span className={styles.liveDot} />

              <div>
                <strong>Live Events</strong>
                <span>Happening near you</span>
              </div>
            </div>

            <div className={styles.imageCaption}>
              <span>EXPERIENCE MORE</span>
              <h2>Feel the moment.</h2>
            </div>
          </div>

          <div className={styles.visualOrb} />
        </div>
      </section>

      {/* CATEGORIES */}
      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.sectionLabel}>EXPLORE BY INTEREST</span>

            <h2>Discover Categories</h2>
          </div>

          <Link
            to="/events"
            className={styles.viewAll}
            onClick={() => changeCategory("All")}
          >
            View all <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className={styles.categories}>
          {categories.map((category, index) => {
            const Icon = category.icon;

            const count = events.filter(
              (event) =>
                event.category?.toLowerCase() === category.title.toLowerCase(),
            ).length;

            return (
              <Link
                to="/events"
                className={styles.categoryCard}
                key={category.title}
                onClick={() => changeCategory(category.title)}
              >
                <span
                  className={`${styles.categoryIcon} ${
                    styles[`category${index}`]
                  }`}
                >
                  <Icon size={25} />
                </span>

                <div>
                  <h3>{category.title}</h3>
                  <p>{count} events</p>
                </div>

                <ArrowUpRight className={styles.categoryArrow} size={19} />
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.sectionLabel}>DON'T MISS OUT</span>

            <h2>Featured Events</h2>

            <p className={styles.sectionDescription}>
              Experiences worth making time for.
            </p>
          </div>

          <Link to="/events" className={styles.viewAll}>
            Explore all <ArrowUpRight size={17} />
          </Link>
        </div>

        {eventsLoading && <p>Loading events...</p>}

        {eventsError && (
          <div>
            <p>Failed to load events.</p>

            <button onClick={fetchEvents}>Try again</button>
          </div>
        )}

        {!eventsLoading && !eventsError && featuredEvents.length === 0 && (
          <p>No approved events yet.</p>
        )}

        <div className={styles.eventsGrid}>
          {featuredEvents.map((event, index) => {
            const colors = ["purple", "orange", "blue"];
            const color = colors[index % colors.length];

            return (
              <article className={styles.eventCard} key={event.id}>
                <div className={styles.eventImage}>
                  <img
                    src={event.image_url || "/img/event-1.jpg"}
                    alt={event.title}
                  />

                  <span className={`${styles.eventTag} ${styles[color]}`}>
                    {event.category}
                  </span>

                  <button
                    type="button"
                    className={styles.favorite}
                    aria-label="Toggle favorite"
                    onClick={() => toggleFavorite(event.id)}
                  >
                    <Heart
                      size={19}
                      fill={isFavorite(event.id) ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                <div className={styles.eventInfo}>
                  <span className={styles.eventDate}>
                    <CalendarDays size={15} />
                    {formatDate(event.event_date)}
                  </span>

                  <h3>{event.title}</h3>

                  <p className={styles.eventLocation}>
                    <MapPin size={15} />
                    {event.venue || event.address || "Kyrgyzstan"}
                  </p>

                  <div className={styles.eventBottom}>
                    <strong>
                      {Number(event.price) === 0
                        ? "Free"
                        : `From ${Number(event.price).toLocaleString()} сом`}
                    </strong>

                    <Link
                      to={`/events/${event.id}`}
                      aria-label={`Explore ${event.title}`}
                    >
                      <ArrowUpRight size={19} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ORGANIZER CTA */}
      <section className={styles.organizerBanner}>
        <div className={styles.bannerGlow} />

        <div className={styles.bannerContent}>
          <span className={styles.sectionLabel}>FOR EVENT ORGANIZERS</span>

          <h2>
            Your event deserves
            <br />
            <span>the spotlight.</span>
          </h2>

          <p>
            Create your event, reach your audience, and turn great ideas into
            unforgettable moments.
          </p>

          <Link to="/register" className={styles.primaryButton}>
            Start Creating
            <ArrowRight size={19} />
          </Link>
        </div>

        <div className={styles.bannerIcon}>
          <Ticket size={100} strokeWidth={1} />
          <Sparkles size={27} />
        </div>
      </section>
    </div>
  );
};

export default Home;
