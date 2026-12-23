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
} from "lucide-react";

import styles from "./Home.module.scss";
import heroImg from "../../../public/img/hero-event.jpg";
import event from "../../../public/img/event-1.jpg";

const categories = [
  { title: "Music", icon: Music2, count: "120+ events" },
  { title: "Sports", icon: Trophy, count: "45+ events" },
  { title: "Art & Culture", icon: Palette, count: "32+ events" },
  { title: "Concerts", icon: Mic2, count: "80+ events" },
];

const events = [
  {
    title: "Mountain Music Festival",
    category: "MUSIC FESTIVAL",
    date: "DEC 20, 2026",
    location: "Bishkek, Kyrgyzstan",
    price: "From 1,500 сом",
    image: <img src={event.image} alt={event.title} />,
    color: "purple",
  },
  {
    title: "Night of Champions",
    category: "SPORTS",
    date: "DEC 24, 2026",
    location: "Bishkek Arena",
    price: "From 800 сом",
    image: <img src={event.image} alt={event.title} />,
    color: "orange",
  },
  {
    title: "Art Space Exhibition",
    category: "ART & CULTURE",
    date: "DEC 28, 2026",
    location: "Bishkek, Kyrgyzstan",
    price: "From 500 сом",
    image: "/img/event-1.jpg",
    color: "blue",
  },
];

const Home = () => {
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
              <strong>250+</strong>
              <span>Events</span>
            </div>
            <div>
              <strong>15K+</strong>
              <span>Visitors</span>
            </div>
            <div>
              <strong>12+</strong>
              <span>Categories</span>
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

          <Link to="/events" className={styles.viewAll}>
            View all <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className={styles.categories}>
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <Link
                to="/events"
                className={styles.categoryCard}
                key={category.title}
              >
                <span
                  className={`${styles.categoryIcon} ${styles[`category${index}`]}`}
                >
                  <Icon size={25} />
                </span>

                <div>
                  <h3>{category.title}</h3>
                  <p>{category.count}</p>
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

        <div className={styles.eventsGrid}>
          {events.map((event) => (
            <article className={styles.eventCard} key={event.title}>
              <div className={styles.eventImage}>
                <img src={event.image} alt={event.title} />

                <span className={`${styles.eventTag} ${styles[event.color]}`}>
                  {event.category}
                </span>

                <button
                  className={styles.favorite}
                  aria-label="Add to favorites"
                >
                  ♡
                </button>
              </div>

              <div className={styles.eventInfo}>
                <span className={styles.eventDate}>
                  <CalendarDays size={15} />
                  {event.date}
                </span>

                <h3>{event.title}</h3>

                <p className={styles.eventLocation}>
                  <MapPin size={15} />
                  {event.location}
                </p>

                <div className={styles.eventBottom}>
                  <strong>{event.price}</strong>
                  <Link to="/events" aria-label={`Explore ${event.title}`}>
                    <ArrowUpRight size={19} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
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
