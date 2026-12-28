import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

import { supabase } from "../../pages/services/supabase/SupabaseClient";

const MainContext = createContext(null);

export function MainProvider({ children }) {
  // AUTH
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // PROFILE
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);

  // EVENTS
  const [events, setEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [eventsError, setEventsError] = useState(null);

  // FILTERS
  const [city, setCity] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [selectedEventType, setSelectedEventType] = useState("all");

  // FAVORITES
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("eventhub-favorites") || "[]",
      );

      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  // GET APPROVED EVENTS
  const fetchEvents = useCallback(async () => {
    setEventsLoading(true);
    setEventsError(null);

    try {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("status", "approved")
        .order("event_date", { ascending: true });

      if (error) throw error;

      setEvents(data ?? []);
    } catch (error) {
      console.error("Events error:", error.message);
      setEventsError(error.message);
      setEvents([]);
    } finally {
      setEventsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  // CITY
  function changeCity(newCity) {
    setCity(newCity);
  }

  // CATEGORY
  function changeCategory(newCategory) {
    setSelectedCategory(newCategory);
  }

  // FAVORITES
  function toggleFavorite(eventId) {
    setFavorites((prev) => {
      const id = String(eventId);

      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }

      return [...prev, id];
    });
  }

  function isFavorite(eventId) {
    return favorites.includes(String(eventId));
  }

  useEffect(() => {
    localStorage.setItem("eventhub-favorites", JSON.stringify(favorites));
  }, [favorites]);

  // RESET FILTERS
  function resetFilters() {
    setCity("all");
    setSelectedCategory("All");
    setSearchQuery("");
    setSelectedDate("");
    setMinPrice(0);
    setMaxPrice(10000);
    setSelectedEventType("all");
  }

  // AUTH SESSION
  useEffect(() => {
    let active = true;

    async function getCurrentSession() {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        if (!active) return;

        setSession(data.session);
        setUser(data.session?.user ?? null);
      } catch (error) {
        console.error("Session error:", error.message);
      } finally {
        if (active) setAuthLoading(false);
      }
    }

    getCurrentSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, newSession) => {
      if (!active) return;

      setSession(newSession);
      setUser(newSession?.user ?? null);
      setAuthLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // LOAD PROFILE
  useEffect(() => {
    let active = true;

    async function loadProfile() {
      if (!user) {
        setProfile(null);
        setProfileLoading(false);
        return;
      }

      setProfileLoading(true);

      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle();

        if (error) throw error;

        if (active) setProfile(data);
      } catch (error) {
        console.error("Profile error:", error.message);

        if (active) setProfile(null);
      } finally {
        if (active) setProfileLoading(false);
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [user]);

  // LOGOUT
  async function logout() {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      setUser(null);
      setSession(null);
      setProfile(null);

      return true;
    } catch (error) {
      console.error("Logout error:", error.message);
      return false;
    }
  }

  const value = {
    // AUTH
    user,
    session,
    authLoading,
    logout,

    // PROFILE
    profile,
    profileLoading,

    // EVENTS
    events,
    eventsLoading,
    eventsError,
    fetchEvents,

    // FILTERS
    city,
    setCity,
    changeCity,

    selectedCategory,
    setSelectedCategory,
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

    // FAVORITES
    favorites,
    toggleFavorite,
    isFavorite,
  };

  return <MainContext.Provider value={value}>{children}</MainContext.Provider>;
}

export function useMain() {
  const context = useContext(MainContext);

  if (!context) {
    throw new Error("useMain должен использоваться внутри MainProvider");
  }

  return context;
}
