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
import { events } from "../../../shared/data/events";

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const event = events.find((item) => String(item.id) === String(id));

  const { isFavorite, toggleFavorite } = useMain();

  const favorite = isFavorite(event.id);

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

  // ADD TO FAVORITES
  const handleFavorite = () => {
    setIsFavorite((prev) => !prev);
  };

  const handleBooking = () => {
    navigate(`/payment/${event.id}`);
  };
  const formattedDate = new Date(`${event.date}T00:00:00`).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );

  return (
    <main className={styles.detailsPage}>
      <div className={styles.container}>
        <Link to="/events" className={styles.backLink}>
          <ArrowLeft size={17} />
          Back to events
        </Link>

        <section className={styles.hero}>
          <img src={event.image} alt={event.title} />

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
                {event.location}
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

        <section className={styles.content}>
          <div className={styles.mainInfo}>
            <div className={styles.sectionHeading}>
              <span>ABOUT THIS EVENT</span>
              <h2>About the experience</h2>
            </div>

            <p className={styles.description}>{event.description}</p>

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
                  <strong>{event.time}</strong>
                </div>
              </div>

              <div className={styles.infoCard}>
                <MapPin />

                <div>
                  <small>Venue</small>
                  <strong>{event.venue}</strong>
                </div>
              </div>

              <div className={styles.infoCard}>
                <Users />

                <div>
                  <small>Organizer</small>
                  <strong>{event.organizer}</strong>
                </div>
              </div>
            </div>

            <div className={styles.venueSection}>
              <h2>Event location</h2>

              <div className={styles.venuePlaceholder}>
                <MapPin size={35} />

                <strong>{event.venue}</strong>

                <span>{event.location}</span>
              </div>
            </div>
          </div>

          <aside className={styles.bookingCard}>
            <div className={styles.bookingTop}>
              <span>STARTING FROM</span>

              <div className={styles.price}>
                {event.price === 0
                  ? "Free"
                  : event.price.toLocaleString("en-US")}

                {event.price !== 0 && <small>сом</small>}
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
            >
              Book tickets
              <ArrowUpRight size={18} />
            </button>

            <button
              type="button"
              className={styles.favoriteButton}
              onClick={() => toggleFavorite(event.id)}
            >
              <Heart size={17} fill={favorite ? "currentColor" : "none"} />

              {favorite ? "Added to favorites" : "Add to favorites"}
            </button>

            <p className={styles.bookingNote}>
              Ticket availability and booking will be connected later.
            </p>
          </aside>
        </section>
      </div>
    </main>
  );
};

export default EventDetails;
