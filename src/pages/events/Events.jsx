import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
  Search,
  SlidersHorizontal,
  CalendarDays,
  MapPin,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Music2,
  Trophy,
  Palette,
  Mic2,
  Ticket,
} from "lucide-react";

import styles from "./Events.module.scss";
import { useMain } from "../../app/provider/MainProvider";
import { cities } from "../../shared/data/cities";

const ITEMS_PER_PAGE = 6;

const categories = [
  { name: "All Events", icon: Ticket },
  { name: "Music", icon: Music2 },
  { name: "Sports", icon: Trophy },
  { name: "Art & Culture", icon: Palette },
  { name: "Concerts", icon: Mic2 },
];

const categoryTranslations = {
  Music: "музыка музыкальный музыкальное music",
  Sports: "спорт спортивный чемпионат футбол sports",
  "Art & Culture": "искусство выставка культура художественный art culture",
  Concerts: "концерт концерты музыка выступление concerts",
};

const cityTranslations = {
  bishkek: "бишкек bishkek",
  osh: "ош osh",
  karakol: "каракол karakol",
  "jalal-abad": "жалал абад жалал-абад jalal abad",
};

const searchSynonyms = {
  музыка: "music concert concerts",
  music: "музыка концерт concerts",
  спорт: "sports football чемпионат",
  sport: "sports футбол чемпионат",
  футбол: "football sports спорт",
  концерт: "concert concerts музыка",
  концерты: "concert concerts музыка",
  искусство: "art culture выставка культура",
  выставка: "exhibition art culture искусство",
  культура: "culture art искусство",
  бишкек: "bishkek",
  bishkek: "бишкек",
  ош: "osh",
  каракол: "karakol",
};

const normalizeText = (value = "") =>
  String(value)
    .toLocaleLowerCase("ru")
    .replace(/ё/g, "е")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .replace(/\s+/g, " ");

const Events = () => {
  const {
    events,
    eventsLoading,
    eventsError,
    fetchEvents,

    city,
    changeCity,

    selectedCategory,
    changeCategory,

    searchQuery,
    setSearchQuery,

    selectedDate,
    setSelectedDate,

    minPrice,
    setMinPrice,

    maxPrice,
    setMaxPrice,

    selectedEventType,
    setSelectedEventType,

    resetFilters,
  } = useMain();

  const [sortBy, setSortBy] = useState("recommended");
  const [currentPage, setCurrentPage] = useState(1);

  // RESET PAGE WHEN FILTERS CHANGE
  useEffect(() => {
    setCurrentPage(1);
  }, [
    city,
    selectedCategory,
    searchQuery,
    selectedDate,
    minPrice,
    maxPrice,
    selectedEventType,
    sortBy,
  ]);

  // FILTER EVENTS
  const filteredEvents = events.filter((event) => {
    const query = normalizeText(searchQuery);

    const eventCity = normalizeText(
      event.city_id || event.city || event.cityId || "",
    );

    const searchableText = normalizeText(
      `${event.title} ${event.category}
      ${event.venue} ${event.address}
      ${event.description}
      ${categoryTranslations[event.category] || ""}
      ${cityTranslations[eventCity] || ""}`,
    );

    const searchWords = query.split(" ");

    const matchesSearch =
      !query ||
      searchWords.every((word) => {
        const synonym = searchSynonyms[word];

        return (
          searchableText.includes(word) ||
          (synonym &&
            synonym.split(" ").some((item) => searchableText.includes(item)))
        );
      });

    const matchesCategory =
      selectedCategory === "All" ||
      normalizeText(event.category) === normalizeText(selectedCategory);

    const matchesCity =
      city === "all" ||
      eventCity === normalizeText(city) ||
      normalizeText(`${event.venue} ${event.address}`).includes(
        normalizeText(city),
      ) ||
      normalizeText(`${event.venue} ${event.address}`).includes(
        normalizeText(cityTranslations[city]?.split(" ")[0]),
      );

    const matchesDate = !selectedDate || event.event_date === selectedDate;

    const price = Number(event.price ?? 0);

    const matchesPrice = price >= minPrice && price <= maxPrice;

    const matchesEventType =
      selectedEventType === "all" ||
      (selectedEventType === "free" && price === 0) ||
      (selectedEventType === "paid" && price > 0);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesCity &&
      matchesDate &&
      matchesPrice &&
      matchesEventType
    );
  });

  // SORT EVENTS
  const sortedEvents = [...filteredEvents].sort((a, b) => {
    switch (sortBy) {
      case "date-asc":
        return (a.event_date || "").localeCompare(b.event_date || "");

      case "date-desc":
        return (b.event_date || "").localeCompare(a.event_date || "");

      case "price-asc":
        return Number(a.price) - Number(b.price);

      case "price-desc":
        return Number(b.price) - Number(a.price);

      case "name-asc":
        return a.title.localeCompare(b.title);

      default:
        return 0;
    }
  });

  // PAGINATION
  const totalPages = Math.ceil(sortedEvents.length / ITEMS_PER_PAGE);

  const safePage = Math.min(currentPage, Math.max(1, totalPages));

  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;

  const currentEvents = sortedEvents.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const changePage = (page) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);

    document.getElementById("events-results")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // PRICE RANGE
  const minPercent = (minPrice / 10000) * 100;
  const maxPercent = (maxPrice / 10000) * 100;

  // RESET FILTERS
  const handleReset = () => {
    resetFilters();
    setSortBy("recommended");
    setCurrentPage(1);
  };

  return (
    <main className={styles.eventsPage}>
      <div className={styles.container}>
        {/* INTRO */}
        <section className={styles.pageIntro}>
          <div>
            <span className={styles.eyebrow}>
              <span />
              EXPLORE KYRGYZSTAN
            </span>

            <h1>
              Discover <span>Events</span>
            </h1>

            <p>
              Find your next unforgettable experience. Explore concerts, sports,
              art and more.
            </p>
          </div>

          <div className={styles.introDecoration}>
            <CalendarDays size={76} strokeWidth={1} />
          </div>
        </section>

        {/* SEARCH PANEL */}
        <section className={styles.searchPanel}>
          <div className={styles.searchInput}>
            <Search size={21} />

            <input
              type="text"
              placeholder="Search events, artists, venues..."
              aria-label="Search events"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className={styles.locationInput}>
            <MapPin />

            <select
              value={city}
              onChange={(e) => changeCity(e.target.value)}
              aria-label="Select city"
            >
              <option value="all">All cities</option>

              {cities
                .filter((item) => item.id !== "all")
                .map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
            </select>

            <ChevronDown />
          </div>

          <div className={styles.searchDivider} />

          <div className={styles.dateInput}>
            <CalendarDays size={19} />

            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              aria-label="Select event date"
            />

            <ChevronDown size={17} />
          </div>

          <button
            type="button"
            className={styles.searchButton}
            onClick={() =>
              document
                .getElementById("events-results")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <Search size={18} />
            Search
          </button>
        </section>

        {/* CONTENT */}
        <section className={styles.content}>
          {/* FILTERS */}
          <aside className={styles.filters}>
            <div className={styles.filterHeading}>
              <h2>Filters</h2>

              <button
                type="button"
                className={styles.resetButton}
                onClick={handleReset}
              >
                Reset all
              </button>

              <SlidersHorizontal size={19} />
            </div>

            {/* CATEGORIES */}
            <div className={styles.filterGroup}>
              <h3>Categories</h3>

              <div className={styles.categoryList}>
                {categories.map((category) => {
                  const Icon = category.icon;

                  const categoryValue =
                    category.name === "All Events" ? "All" : category.name;

                  return (
                    <button
                      type="button"
                      key={category.name}
                      className={`${styles.categoryOption} ${
                        selectedCategory === categoryValue ? styles.active : ""
                      }`}
                      onClick={() => changeCategory(categoryValue)}
                    >
                      <Icon size={18} />
                      <span>{category.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* PRICE */}
            <div className={styles.filterGroup}>
              <h3>Price range</h3>

              <div className={styles.priceInputs}>
                <label>
                  <span>Min</span>

                  <input
                    type="number"
                    min="0"
                    max={maxPrice}
                    value={minPrice}
                    onChange={(e) => {
                      const value = Math.max(0, Number(e.target.value));

                      setMinPrice(Math.min(value, maxPrice));
                    }}
                  />
                </label>

                <label>
                  <span>Max</span>

                  <input
                    type="number"
                    min={minPrice}
                    max="10000"
                    value={maxPrice}
                    onChange={(e) => {
                      const value = Math.max(0, Number(e.target.value));

                      setMaxPrice(Math.min(10000, Math.max(value, minPrice)));
                    }}
                  />
                </label>
              </div>

              <div className={styles.rangeSlider}>
                <div
                  className={styles.rangeTrack}
                  style={{
                    left: `${minPercent}%`,
                    width: `${maxPercent - minPercent}%`,
                  }}
                />

                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="100"
                  value={minPrice}
                  aria-label="Minimum price"
                  onChange={(e) =>
                    setMinPrice(Math.min(Number(e.target.value), maxPrice))
                  }
                />

                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="100"
                  value={maxPrice}
                  aria-label="Maximum price"
                  onChange={(e) =>
                    setMaxPrice(Math.max(Number(e.target.value), minPrice))
                  }
                />
              </div>

              <div className={styles.priceLabels}>
                <span>{minPrice.toLocaleString()} сом</span>
                <span>{maxPrice.toLocaleString()} сом</span>
              </div>
            </div>

            {/* EVENT TYPE */}
            <div className={styles.filterGroup}>
              <h3>Event type</h3>

              {[
                { value: "all", label: "All events" },
                { value: "free", label: "Free events" },
                { value: "paid", label: "Paid events" },
              ].map((type) => (
                <label className={styles.checkOption} key={type.value}>
                  <input
                    type="radio"
                    name="eventType"
                    checked={selectedEventType === type.value}
                    onChange={() => setSelectedEventType(type.value)}
                  />

                  {type.label}
                </label>
              ))}
            </div>

            <div className={styles.filterNote}>
              <span>✦</span>
              More filters coming soon
            </div>
          </aside>

          {/* EVENTS LIST */}
          <div className={styles.eventContent} id="events-results">
            <div className={styles.resultsHeader}>
              <div>
                <h2>All Events</h2>

                <p>{sortedEvents.length} events found</p>
              </div>

              <div className={styles.sortControl}>
                <span>Sort by:</span>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort events"
                >
                  <option value="recommended">Recommended</option>

                  <option value="date-asc">Date: earliest</option>

                  <option value="date-desc">Date: latest</option>

                  <option value="price-asc">Price: low to high</option>

                  <option value="price-desc">Price: high to low</option>

                  <option value="name-asc">Name: A–Z</option>
                </select>

                <ChevronDown size={16} />
              </div>
            </div>

            {/* LOADING */}
            {eventsLoading ? (
              <div className={styles.emptyState}>
                <h3>Loading events...</h3>
              </div>
            ) : eventsError ? (
              <div className={styles.emptyState}>
                <h3>Failed to load events</h3>

                <button type="button" onClick={fetchEvents}>
                  Try again
                </button>
              </div>
            ) : currentEvents.length > 0 ? (
              /* EVENT CARDS */
              <div className={styles.eventGrid}>
                {currentEvents.map((event) => (
                  <article className={styles.eventCard} key={event.id}>
                    <Link
                      to={`/events/${event.id}`}
                      className={styles.eventImage}
                    >
                      <img
                        src={event.image_url || "/img/event-1.jpg"}
                        alt={event.title}
                      />

                      <span className={styles.eventTag}>{event.category}</span>

                      <span className={styles.imageArrow}>
                        <ArrowUpRight size={19} />
                      </span>
                    </Link>

                    <div className={styles.eventInfo}>
                      <span className={styles.eventCategory}>
                        {event.category}
                      </span>

                      <h3>
                        <Link to={`/events/${event.id}`}>{event.title}</Link>
                      </h3>

                      <div className={styles.eventMeta}>
                        <span>
                          <CalendarDays size={15} />

                          {event.event_date
                            ? new Date(
                                `${event.event_date}T12:00:00`,
                              ).toLocaleDateString("en-GB")
                            : "Date not specified"}
                        </span>

                        <span>
                          <MapPin size={15} />

                          {event.venue || event.address || "Kyrgyzstan"}
                        </span>
                      </div>

                      <div className={styles.cardBottom}>
                        <div className={styles.price}>
                          <small>From</small>

                          <strong>
                            {Number(event.price) === 0
                              ? "Free"
                              : `${Number(event.price).toLocaleString()} сом`}
                          </strong>
                        </div>

                        <Link
                          to={`/events/${event.id}`}
                          className={styles.viewButton}
                        >
                          Details
                          <ArrowUpRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className={styles.emptyState}>
                <Search size={32} />

                <h3>No events found</h3>

                <p>Try changing your filters.</p>

                <button type="button" onClick={handleReset}>
                  Reset filters
                </button>
              </div>
            )}

            {/* PAGINATION */}
            {!eventsLoading && !eventsError && totalPages > 1 && (
              <div className={styles.pagination}>
                <button
                  type="button"
                  className={styles.nextPage}
                  disabled={safePage === 1}
                  onClick={() => changePage(safePage - 1)}
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1,
                ).map((page) => (
                  <button
                    type="button"
                    key={page}
                    className={
                      safePage === page ? styles.pageActive : styles.pageButton
                    }
                    aria-current={safePage === page ? "page" : undefined}
                    onClick={() => changePage(page)}
                  >
                    {page}
                  </button>
                ))}

                <button
                  type="button"
                  className={styles.nextPage}
                  disabled={safePage === totalPages}
                  onClick={() => changePage(safePage + 1)}
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Events;
