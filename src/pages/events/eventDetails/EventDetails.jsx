import { Link, useParams, useNavigate } from "react-router-dom";
import { useMain } from "../../../app/provider/MainProvider";

import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Share2,
  Heart,
  Ticket,
  Users,
  ShieldCheck,
} from "lucide-react";

import styles from "./EventDetails.module.scss";

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    events,
    eventsLoading,
    eventsError,
    fetchEvents,
    isFavorite,
    toggleFavorite,
  } = useMain();

  const event = events.find((item) => String(item.id) === String(id));

  // LOADING
  if (eventsLoading) {
    return (
      <main className={styles.notFound}>
        <h1>Loading event...</h1>
        <p>Please wait.</p>
      </main>
    );
  }

  // DATABASE ERROR
  if (eventsError) {
    return (
      <main className={styles.notFound}>
        <h1>Something went wrong</h1>
        <p>Failed to load event.</p>

        <button type="button" onClick={fetchEvents}>
          Try again
        </button>
      </main>
    );
  }

  // EVENT NOT FOUND
  if (!event) {
    return (
      <main className={styles.notFound}>
        <h1>Event not found</h1>
        <p>This event does not exist or has been removed.</p>

        <Link to="/events">
          <ArrowLeft size={17} />
          Back to events
        </Link>
      </main>
    );
  }

  // FAVORITES
  const favorite = isFavorite(event.id);

  // EVENT DATA
  const image = event.image_url || "/img/event-1.jpg";
  const venue = event.venue || "Not specified";
  const location = event.address || event.venue || "Kyrgyzstan";

  const price = Number(event.price ?? 0);

  const formattedDate = event.event_date
    ? new Date(`${event.event_date}T12:00:00`).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Date to be announced";

  const formattedTime = event.start_time
    ? event.start_time.slice(0, 5)
    : "Time to be announced";

  // SHARE
  const handleShare = async () => {
    const shareData = {
      title: event.title,
      text: `Check out this event: ${event.title}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        alert("Event link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Share error:", error);
      }
    }
  };

  // FAVORITE
  const handleFavorite = () => {
    toggleFavorite(event.id);
  };

  // BOOKING
  const handleBooking = () => {
    navigate(`/payment/${event.id}`);
  };

  return (
    <main className={styles.detailsPage}>
      <div className={styles.container}>
        <Link to="/events" className={styles.backLink}>
          <ArrowLeft size={17} />
          Back to events
        </Link>

        {/* HERO */}
        <section className={styles.hero}>
          <img src={image} alt={event.title} />

          <div className={styles.heroOverlay} />

          <div className={styles.heroContent}>
            <span className={styles.category}>{event.category}</span>

            <h1>{event.title}</h1>

            <div className={styles.heroMeta}>
              <span>
                <CalendarDays size={17} />
                {formattedDate}
              </span>

              <span>
                <MapPin size={17} />
                {location}
              </span>
            </div>
          </div>

          <button
            type="button"
            className={styles.shareButton}
            aria-label="Share event"
            onClick={handleShare}
          >
            <Share2 size={19} />
          </button>
        </section>

        {/* CONTENT */}
        <section className={styles.content}>
          <div className={styles.mainInfo}>
            <div className={styles.sectionHeading}>
              <span>ABOUT THIS EVENT</span>
              <h2>About the experience</h2>
            </div>

            <p className={styles.description}>
              {event.description || "No description available."}
            </p>

            <div className={styles.infoGrid}>
              <div className={styles.infoCard}>
                <CalendarDays />

                <div>
                  <small>Date</small>
                  <strong>{formattedDate}</strong>
                </div>
              </div>

              <div className={styles.infoCard}>
                <Clock3 />

                <div>
                  <small>Time</small>
                  <strong>{formattedTime}</strong>
                </div>
              </div>

              <div className={styles.infoCard}>
                <MapPin />

                <div>
                  <small>Venue</small>
                  <strong>{venue}</strong>
                </div>
              </div>

              <div className={styles.infoCard}>
                <Users />

                <div>
                  <small>Available tickets</small>
                  <strong>{event.tickets ?? 0}</strong>
                </div>
              </div>
            </div>

            {/* LOCATION */}
            <div className={styles.venueSection}>
              <h2>Event location</h2>

              <div className={styles.venuePlaceholder}>
                <MapPin size={35} />

                <strong>{venue}</strong>

                <span>{location}</span>
              </div>
            </div>
          </div>

          {/* BOOKING CARD */}
          <aside className={styles.bookingCard}>
            <div className={styles.bookingTop}>
              <span>STARTING FROM</span>

              <div className={styles.price}>
                {price === 0 ? "Free" : price.toLocaleString("en-US")}

                {price !== 0 && <small>сом</small>}
              </div>
            </div>

            <div className={styles.bookingDivider} />

            <div className={styles.bookingFeature}>
              <ShieldCheck size={19} />
              <span>Secure ticket booking</span>
            </div>

            <div className={styles.bookingFeature}>
              <Ticket size={19} />
              <span>Digital tickets</span>
            </div>

            <button
              type="button"
              className={styles.bookButton}
              onClick={handleBooking}
              disabled={Number(event.tickets) <= 0}
            >
              {Number(event.tickets) <= 0 ? "Sold out" : "Book tickets"}

              <ArrowUpRight size={18} />
            </button>

            <button
              type="button"
              className={styles.favoriteButton}
              onClick={handleFavorite}
            >
              <Heart size={17} fill={favorite ? "currentColor" : "none"} />

              {favorite ? "Added to favorites" : "Add to favorites"}
            </button>

            <p className={styles.bookingNote}>
              Ticket booking is available through the payment page.
            </p>
          </aside>
        </section>
      </div>
    </main>
  );
};

export default EventDetails;
