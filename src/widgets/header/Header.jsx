
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Ticket,
  Search,
  Menu,
  X,
  Plus,
  Heart,
  UserRound,
  LogOut,
} from "lucide-react";
import { useState } from "react";

import styles from "./Header.module.scss";
import { useMain } from "../../app/provider/MainProvider";

const navigation = [
  { title: "Home", path: "/" },
  { title: "Events", path: "/events" },
  { title: "About", path: "/about" },
  { title: "Contact", path: "/contact" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navigate = useNavigate();

  const {
    favorites,
    searchQuery,
    setSearchQuery,
    user,
    logout,
    authLoading,
  } = useMain();

  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter") {
      navigate("/events");
      setIsSearchOpen(false);
    }

    if (e.key === "Escape") {
      setIsSearchOpen(false);
    }
  };

  const handleLogout = async () => {
    const success = await logout();

    if (success) {
      setIsMenuOpen(false);
      navigate("/login");
    }
  };

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* LOGO */}
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>
            <Ticket size={25} strokeWidth={2.5} />
          </span>

          <span className={styles.logoText}>
            EventHub <span>KG</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className={styles.navigation}>
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              {item.title}
            </NavLink>
          ))}
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className={styles.actions}>
          {/* FAVORITES */}
          <Link to="/favorites" className={styles.favoriteLink}>
            <Heart size={19} />
            <span>Favorites</span>

            {favorites.length > 0 && (
              <span className={styles.favoriteCount}>
                {favorites.length}
              </span>
            )}
          </Link>

          {/* SEARCH */}
          <button
            type="button"
            onClick={() => setIsSearchOpen((prev) => !prev)}
            className={styles.searchButton}
            aria-label="Search"
          >
            {isSearchOpen ? <X size={20} /> : <Search size={20} />}
          </button>

          {isSearchOpen && (
            <input
              type="text"
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search events..."
              autoFocus
            />
          )}

          {/* AUTHENTICATION */}
          {authLoading ? (
            <span className={styles.authLoading}>Loading...</span>
          ) : user ? (
            <div className={styles.userActions}>
              <Link to="/profile" className={styles.profileButton}>
                <UserRound size={18} />
                <span>Profile</span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className={styles.logoutButton}
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className={styles.signIn}>
                Sign in
              </Link>

              <Link to="/register" className={styles.createButton}>
                <Plus size={18} />
                <span>Create Event</span>
              </Link>
            </>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className={styles.mobileMenu}>
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `${styles.mobileLink} ${isActive ? styles.active : ""}`
              }
            >
              {item.title}
            </NavLink>
          ))}

          <Link
            to="/favorites"
            className={styles.mobileLink}
            onClick={closeMobileMenu}
          >
            <Heart size={18} />
            Favorites ({favorites.length})
          </Link>

          {authLoading ? (
            <span className={styles.authLoading}>Loading...</span>
          ) : user ? (
            <>
              <Link
                to="/profile"
                className={styles.mobileLink}
                onClick={closeMobileMenu}
              >
                <UserRound size={18} />
                Profile
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className={styles.mobileSignIn}
              >
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={styles.mobileSignIn}
                onClick={closeMobileMenu}
              >
                Sign in
              </Link>

              <Link
                to="/register"
                className={styles.mobileCreate}
                onClick={closeMobileMenu}
              >
                <Plus size={18} />
                Create Event
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
