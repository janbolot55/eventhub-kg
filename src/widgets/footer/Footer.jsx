import { Link } from "react-router-dom";
import { Ticket, Camera, Users, Send, ArrowUpRight } from "lucide-react";

import styles from "./Footer.module.scss";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.glow} />

      <div className={styles.container}>
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <span className={styles.logoIcon}>
                <Ticket size={24} />
              </span>

              <span>
                EventHub <b>KG</b>
              </span>
            </Link>

            <p>
              Discover amazing events.
              <br />
              Create unforgettable moments.
            </p>

            <div className={styles.socials}>
              <a href="#instagram" aria-label="Instagram">
                <Camera size={19} />
              </a>

              <a href="#facebook" aria-label="Facebook">
                <Users size={19} />
              </a>

              <a href="#telegram" aria-label="Telegram">
                <Send size={19} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className={styles.column}>
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/events">All Events</Link>
            <Link to="/events">Popular Events</Link>
            <Link to="/events">Categories</Link>
          </div>

          {/* Organizers */}
          <div className={styles.column}>
            <h3>For Organizers</h3>
            <Link to="/register">Create an Event</Link>
            <Link to="/login">Organizer Login</Link>
            <Link to="/register">Get Started</Link>
          </div>

          {/* Support */}
          <div className={styles.column}>
            <h3>Support</h3>
            <Link to="/contact">Contact Us</Link>
            <Link to="/about">About Us</Link>
            <a href="mailto:support@eventhub.kg">Help Center</a>
          </div>
        </div>

        {/* Bottom */}
        <div className={styles.bottom}>
          <p>© 2026 EventHub KG. All rights reserved.</p>

          <div className={styles.legal}>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>

          <a href="#top" className={styles.backToTop}>
            Back to top
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
