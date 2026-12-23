import { useState } from "react";
import {
  UserRound,
  Building2,
  Bell,
  ShieldCheck,
  Camera,
  Save,
  Mail,
  Phone,
  MapPin,
  Globe,
} from "lucide-react";
import styles from "./Settings.module.scss";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const [notifications, setNotifications] = useState({
    bookings: true,
    cancellations: true,
    updates: false,
    marketing: false,
  });

  const tabs = [
    { id: "profile", label: "Profile", icon: UserRound },
    { id: "organization", label: "Organization", icon: Building2 },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: ShieldCheck },
  ];

  const toggleNotification = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <section className={styles.settings}>
      <div className={styles.pageHeader}>
        <div>
          <span className={styles.eyebrow}>ORGANIZER / SETTINGS</span>
          <h1>Settings</h1>
          <p>Manage your organizer account and preferences.</p>
        </div>
      </div>

      <div className={styles.settingsLayout}>
        <aside className={styles.settingsSidebar}>
          <h3>ACCOUNT SETTINGS</h3>

          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                className={`${styles.tabButton} ${
                  activeTab === tab.id ? styles.activeTab : ""
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </aside>

        <div className={styles.settingsContent}>
          {activeTab === "profile" && (
            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <div>
                  <h2>Personal Information</h2>
                  <p>Update your personal account details.</p>
                </div>
              </div>

              <div className={styles.avatarSection}>
                <div className={styles.profileAvatar}>JD</div>
                <div>
                  <strong>Profile Photo</strong>
                  <p>Upload a photo to personalize your account.</p>
                  <button className={styles.uploadButton}>
                    <Camera size={15} />
                    Change Photo
                  </button>
                </div>
              </div>

              <div className={styles.formGrid}>
                <label>
                  Full Name
                  <input type="text" defaultValue="John Doe" />
                </label>

                <label>
                  Email Address
                  <input type="email" defaultValue="john@example.com" />
                </label>

                <label>
                  Phone Number
                  <input type="tel" defaultValue="+996 700 000 000" />
                </label>

                <label>
                  Location
                  <input type="text" defaultValue="Bishkek, Kyrgyzstan" />
                </label>
              </div>

              <div className={styles.saveArea}>
                <button className={styles.saveButton}>
                  <Save size={16} />
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {activeTab === "organization" && (
            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <div>
                  <h2>Organization Details</h2>
                  <p>Manage your event organization information.</p>
                </div>
              </div>

              <div className={styles.formGrid}>
                <label>
                  Organization Name
                  <input type="text" defaultValue="EventHub Events" />
                </label>

                <label>
                  Business Email
                  <input type="email" defaultValue="business@example.com" />
                </label>

                <label>
                  Contact Number
                  <input type="tel" defaultValue="+996 700 000 000" />
                </label>

                <label>
                  Website
                  <input type="url" placeholder="https://example.com" />
                </label>

                <label className={styles.fullWidth}>
                  Organization Address
                  <input type="text" defaultValue="Bishkek, Kyrgyzstan" />
                </label>

                <label className={styles.fullWidth}>
                  About Organization
                  <textarea
                    rows="4"
                    defaultValue="We organize unforgettable events and experiences."
                  />
                </label>
              </div>

              <div className={styles.saveArea}>
                <button className={styles.saveButton}>
                  <Save size={16} />
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <div>
                  <h2>Notification Preferences</h2>
                  <p>Choose which notifications you want to receive.</p>
                </div>
              </div>

              <div className={styles.notificationList}>
                {[
                  {
                    id: "bookings",
                    title: "New Bookings",
                    description: "Get notified when someone books your event.",
                  },
                  {
                    id: "cancellations",
                    title: "Booking Cancellations",
                    description: "Receive updates when a booking is cancelled.",
                  },
                  {
                    id: "updates",
                    title: "Event Updates",
                    description: "Receive reminders and event-related updates.",
                  },
                  {
                    id: "marketing",
                    title: "News and Promotions",
                    description: "Receive product news and promotional emails.",
                  },
                ].map((item) => (
                  <div className={styles.notificationItem} key={item.id}>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.description}</p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={notifications[item.id]}
                      aria-label={item.title}
                      className={`${styles.switch} ${
                        notifications[item.id] ? styles.switchActive : ""
                      }`}
                      onClick={() => toggleNotification(item.id)}
                    >
                      <span />
                    </button>
                  </div>
                ))}
              </div>

              <div className={styles.saveArea}>
                <button className={styles.saveButton}>
                  <Save size={16} />
                  Save Preferences
                </button>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <div>
                  <h2>Security Settings</h2>
                  <p>Manage your password and account security.</p>
                </div>
              </div>

              <div className={styles.formGrid}>
                <label className={styles.fullWidth}>
                  Current Password
                  <input type="password" placeholder="Enter current password" />
                </label>

                <label>
                  New Password
                  <input type="password" placeholder="Enter new password" />
                </label>

                <label>
                  Confirm New Password
                  <input type="password" placeholder="Confirm new password" />
                </label>
              </div>

              <div className={styles.securityNotice}>
                <ShieldCheck size={20} />
                <div>
                  <strong>Keep your account secure</strong>
                  <p>
                    Use a strong password that you do not use on other websites.
                  </p>
                </div>
              </div>

              <div className={styles.saveArea}>
                <button className={styles.saveButton}>
                  <Save size={16} />
                  Update Password
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Settings;
