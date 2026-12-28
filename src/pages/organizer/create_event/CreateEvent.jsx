import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Ticket,
  ImagePlus,
  Save,
  Send,
} from "lucide-react";

import { useMain } from "../../../app/provider/MainProvider";
import { supabase } from "../../../pages/services/supabase/SupabaseClient";
import styles from "./CreateEvent.module.scss";

const initialForm = {
  title: "",
  category: "",
  event_type: "In-person",
  description: "",
  event_date: "",
  start_time: "",
  venue: "",
  address: "",
  price: "",
  tickets: "",
  ticket_type: "Standard",
};

const CreateEvent = () => {
  const { user } = useMain();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setMessage("Only PNG, JPG and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image must not exceed 5MB.");
      e.target.value = "";
      return;
    }

    setMessage("");
    setImage(file);
  };

  const validate = (status) => {
    if (!form.title.trim()) {
      return "Enter event title.";
    }

    if (!form.category) {
      return "Select category.";
    }

    if (!form.event_date) {
      return "Select event date.";
    }

    if (!form.venue.trim()) {
      return "Enter venue name.";
    }

    if (status === "pending") {
      if (!form.description.trim()) {
        return "Enter event description.";
      }

      if (!form.start_time || !form.address.trim()) {
        return "Enter start time and address.";
      }

      if (form.ticket_type !== "Free" && form.price === "") {
        return "Enter ticket price.";
      }

      if (!Number.isInteger(Number(form.tickets)) || Number(form.tickets) < 1) {
        return "Enter a valid ticket quantity.";
      }
    }

    if (Number(form.price) < 0 || Number(form.tickets) < 0) {
      return "Price and tickets cannot be negative.";
    }

    if (!Number.isInteger(Number(form.tickets))) {
      return "Tickets must be a whole number.";
    }

    return "";
  };

  const uploadImage = async () => {
    if (!image) return null;

    const extension = image.name.split(".").pop().toLowerCase();
    const filePath = `${user.id}/${crypto.randomUUID()}.${extension}`;

    const { error } = await supabase.storage
      .from("event-covers")
      .upload(filePath, image);

    if (error) throw error;

    const { data } = supabase.storage
      .from("event-covers")
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const handleSave = async (status) => {
    if (loading) return;

    setMessage("");

    if (!user) {
      setMessage("Please log in first.");
      return;
    }

    const errorMessage = validate(status);

    if (errorMessage) {
      setMessage(errorMessage);
      return;
    }

    try {
      setLoading(true);

      const imageUrl = await uploadImage();

      const { error } = await supabase.from("events").insert({
        organizer_id: user.id,
        title: form.title.trim(),
        category: form.category,
        event_type: form.event_type,
        description: form.description.trim() || null,
        event_date: form.event_date,
        start_time: form.start_time || null,
        venue: form.venue.trim(),
        address: form.address.trim() || null,
        price: form.ticket_type === "Free" ? 0 : Number(form.price),
        tickets: Number(form.tickets),
        ticket_type: form.ticket_type,
        image_url: imageUrl,
        status,
      });

      if (error) throw error;

      setMessage(
        status === "draft"
          ? "Event saved as draft!"
          : "Event submitted for review!",
      );

      setForm(initialForm);
      setImage(null);

      navigate("/organizer/events");
    } catch (error) {
      console.error("Create event error:", error);
      setMessage(error.message || "Failed to create event.");
    } finally {
      setLoading(false);
    }
  };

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
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter event title"
              />
            </div>

            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label>Category *</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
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
                <select
                  name="event_type"
                  value={form.event_type}
                  onChange={handleChange}
                >
                  <option>In-person</option>
                  <option>Online</option>
                  <option>Hybrid</option>
                </select>
              </div>
            </div>

            <div className={styles.field}>
              <label>Description *</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={6}
                placeholder="Describe your event..."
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
                <input
                  type="date"
                  name="event_date"
                  value={form.event_date}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.field}>
                <label>Start Time *</label>
                <input
                  type="time"
                  name="start_time"
                  value={form.start_time}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label>Venue Name *</label>
              <input
                name="venue"
                value={form.venue}
                onChange={handleChange}
                placeholder="e.g. Bishkek Arena"
              />
            </div>

            <div className={styles.field}>
              <label>Full Address *</label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Street, city, region"
              />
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
                <input
                  type="number"
                  min="0"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  disabled={form.ticket_type === "Free"}
                  placeholder="e.g. 500"
                />
              </div>

              <div className={styles.field}>
                <label>Available Tickets *</label>
                <input
                  type="number"
                  min="1"
                  name="tickets"
                  value={form.tickets}
                  onChange={handleChange}
                  placeholder="e.g. 500"
                />
              </div>
            </div>

            <div className={styles.field}>
              <label>Ticket Type</label>
              <select
                name="ticket_type"
                value={form.ticket_type}
                onChange={handleChange}
              >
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
              <strong>{image ? image.name : "Upload event image"}</strong>
              <span>PNG, JPG or WEBP (max. 5MB)</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImage}
              />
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
            {message && <p role="alert">{message}</p>}

            <button
              type="button"
              className={styles.draftButton}
              disabled={loading}
              onClick={() => handleSave("draft")}
            >
              <Save size={17} />
              {loading ? "Saving..." : "Save as Draft"}
            </button>

            <button
              type="button"
              className={styles.publishButton}
              disabled={loading}
              onClick={() => handleSave("pending")}
            >
              <Send size={17} />
              {loading ? "Processing..." : "Submit for Review"}
            </button>

            <p>Your event will be reviewed by an admin.</p>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default CreateEvent;
