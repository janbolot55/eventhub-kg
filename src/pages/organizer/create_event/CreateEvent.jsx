import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Ticket,
  ImagePlus,
  Save,
  Send,
} from "lucide-react";
import { Link } from "react-router-dom";
import styles from "./CreateEvent.module.scss";

const CreateEvent = () => {
  return (
    <section className={styles.page}>
      <div className={styles.topbar}>
        <div>
          <Link to="/organizer/events" className={styles.backLink}>
            <ArrowLeft size={16} />
            Back to My Events
          </Link>

          <span className={styles.eyebrow}>EVENT MANAGEMENT</span>
          <h1>Create Event</h1>
          <p>Fill in the details to create your new event.</p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.formColumn}>
          <div className={styles.formCard}>
            <div className={styles.cardHeading}>
              <span className={styles.iconBox}>
                <CalendarDays size={19} />
              </span>
              <div>
                <h2>Event Information</h2>
                <p>Basic information about your event.</p>
              </div>
            </div>

            <div className={styles.field}>
              <label>Event Title *</label>
              <input type="text" placeholder="Enter event title" />
            </div>

            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label>Category *</label>
                <select defaultValue="">
                  <option value="" disabled>
                    Select category
                  </option>
                  <option>Music</option>
                  <option>Sports</option>
                  <option>Art & Culture</option>
                  <option>Business</option>
                  <option>Education</option>
                  <option>Technology</option>
                </select>
              </div>

              <div className={styles.field}>
                <label>Event Type</label>
                <select defaultValue="In-person">
                  <option>In-person</option>
                  <option>Online</option>
                  <option>Hybrid</option>
                </select>
              </div>
            </div>

            <div className={styles.field}>
              <label>Description *</label>
              <textarea
                rows="6"
                placeholder="Describe your event, what visitors can expect..."
              />
            </div>
          </div>

          <div className={styles.formCard}>
            <div className={styles.cardHeading}>
              <span className={styles.iconBox}>
                <MapPin size={19} />
              </span>
              <div>
                <h2>Date & Location</h2>
                <p>When and where will your event take place?</p>
              </div>
            </div>

            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label>Event Date *</label>
                <input type="date" />
              </div>

              <div className={styles.field}>
                <label>Start Time *</label>
                <input type="time" />
              </div>
            </div>

            <div className={styles.field}>
              <label>Venue Name *</label>
              <input type="text" placeholder="e.g. Bishkek Arena" />
            </div>

            <div className={styles.field}>
              <label>Full Address *</label>
              <input type="text" placeholder="Street, city, region" />
            </div>
          </div>

          <div className={styles.formCard}>
            <div className={styles.cardHeading}>
              <span className={styles.iconBox}>
                <Ticket size={19} />
              </span>
              <div>
                <h2>Ticket Information</h2>
                <p>Set ticket price and available quantity.</p>
              </div>
            </div>

            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label>Ticket Price (сом) *</label>
                <input type="number" min="0" placeholder="e.g. 500" />
              </div>

              <div className={styles.field}>
                <label>Available Tickets *</label>
                <input type="number" min="1" placeholder="e.g. 500" />
              </div>
            </div>

            <div className={styles.field}>
              <label>Ticket Type</label>
              <select defaultValue="Standard">
                <option>Standard</option>
                <option>VIP</option>
                <option>Free</option>
              </select>
            </div>
          </div>
        </div>

        <aside className={styles.sideColumn}>
          <div className={styles.formCard}>
            <div className={styles.cardHeading}>
              <span className={styles.iconBox}>
                <ImagePlus size={19} />
              </span>
              <div>
                <h2>Event Cover</h2>
                <p>Upload an image for your event.</p>
              </div>
            </div>

            <label className={styles.uploadArea}>
              <ImagePlus size={30} />
              <strong>Upload event image</strong>
              <span>PNG, JPG or WEBP (max. 5MB)</span>
              <input type="file" accept="image/png,image/jpeg,image/webp" />
            </label>
          </div>

          <div className={styles.tipCard}>
            <h3>Tips for a great event</h3>
            <ul>
              <li>Choose a clear and attractive title.</li>
              <li>Add a detailed event description.</li>
              <li>Use a high-quality cover image.</li>
              <li>Double-check the date and location.</li>
            </ul>
          </div>

          <div className={styles.actionCard}>
            <button type="button" className={styles.draftButton}>
              <Save size={17} />
              Save as Draft
            </button>

            <button type="button" className={styles.publishButton}>
              <Send size={17} />
              Publish Event
            </button>

            <p>You can edit your event details later.</p>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default CreateEvent;
