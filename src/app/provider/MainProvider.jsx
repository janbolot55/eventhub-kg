
import { createContext, useContext, useState, useEffect } from "react";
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
    const savedFavorites = localStorage.getItem("eventhub-favorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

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
      const exists = prev.includes(String(eventId));

      if (exists) {
        return prev.filter((id) => id !== String(eventId));
      }

      return [...prev, String(eventId)];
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

  // GET PROFILE FROM SUPABASE
  async function getProfile(userId) {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) {
      console.error("Profile error:", error.message);
      setProfile(null);
      return;
    }

    setProfile(data);
  }

  // AUTH SESSION
  useEffect(() => {
    async function getCurrentSession() {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        setSession(data.session);
        setUser(data.session?.user ?? null);
      } catch (error) {
        console.error("Session error:", error.message);
      } finally {
        setAuthLoading(false);
      }
    }

    getCurrentSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, newSession) => {
      console.log("Auth event:", event);

      setSession(newSession);
      setUser(newSession?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // LOAD PROFILE WHEN USER CHANGES
  useEffect(() => {
    let active = true;

    async function loadProfile() {
      if (!user) {
        setProfile(null);
        setProfileLoading(false);
        return;
      }

      setProfileLoading(true);

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (!active) return;

      if (error) {
        console.error("Profile error:", error.message);
        setProfile(null);
      } else {
        setProfile(data);
      }

      setProfileLoading(false);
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

  return (
    <MainContext.Provider value={value}>
      {children}
    </MainContext.Provider>
  );
}

export function useMain() {
  const context = useContext(MainContext);

  if (!context) {
    throw new Error("useMain должен использоваться внутри MainProvider");
  }

  return context;
}
