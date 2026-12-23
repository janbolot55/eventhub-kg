
import { Link } from "react-router-dom";
import { Heart, ArrowUpRight, CalendarDays, MapPin, Trash2 } from "lucide-react";

import styles from "./Favorites.module.scss";
import { useMain } from "../../app/provider/MainProvider";
import { events } from "../../shared/data/events";

const Favorites = () => {
  const { favorites, toggleFavorite } = useMain();

  const favoriteEvents = events.filter((event) =>
    favorites.includes(String(event.id))
  );

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>YOUR COLLECTION</span>
          <h1>My Favorites</h1>
          <p>Your saved events, all in one place.</p>
        </div>

        {favoriteEvents.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>
              <Heart size={30} />
            </div>

            <h2>No favorites yet</h2>
            <p>
              Explore events and save the ones you don't want to miss.
            </p>

            <Link to="/events" className={styles.exploreButton}>
              Explore events <ArrowUpRight size={18} />
            </Link>
          </div>
        ) : (
          <>
            <div className={styles.results}>
              <span>{favoriteEvents.length} saved events</span>
              <Link to="/events">Explore more events</Link>
            </div>

            <div className={styles.grid}>
              {favoriteEvents.map((event) => (
                <article className={styles.card} key={event.id}>
                  <Link
                    to={`/events/${event.id}`}
                    className={styles.imageLink}
                  >
                    <img src={event.image} alt={event.title} />

                    <span className={styles.category}>
                      {event.category}
                    </span>
                  </Link>

                  <button
                    type="button"
                    className={styles.removeButton}
                    onClick={() => toggleFavorite(event.id)}
                    aria-label={`Remove ${event.title} from favorites`}
                  >
                    <Heart size={18} fill="currentColor" />
                    <Trash2 size={13} />
                  </button>

                  <div className={styles.cardContent}>
                    <h2>{event.title}</h2>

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

                    <div className={styles.cardBottom}>
                      <strong>
                        {event.price === 0
                          ? "Free"
                          : `${event.price.toLocaleString("en-US")} сом`}
                      </strong>

                      <Link to={`/events/${event.id}`}>
                        View details <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
};

export default Favorites;
