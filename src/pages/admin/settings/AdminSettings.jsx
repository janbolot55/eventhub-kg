
import { useState } from "react";
import {
  Settings,
  ShieldCheck,
  Bell,
  Globe,
  Save,
  Mail,
  Lock,
  Database,
} from "lucide-react";
import styles from "./AdminSettings.module.scss";

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState("general");

  const [settings, setSettings] = useState({
    platformName: "EventHub KG",
    email: "admin@eventhub.kg",
    timezone: "Asia/Bishkek",
    language: "English",
    eventApproval: true,
    userRegistration: true,
    emailNotifications: true,
    bookingNotifications: true,
    maintenanceMode: false,
  });

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "security", label: "Security", icon: ShieldCheck },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "system", label: "System", icon: Database },
  ];

  const Toggle = ({ label, description, checked, onChange }) => (
    <div className={styles.toggleRow}>
      <div>
        <strong>{label}</strong>
        <p>{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        className={`${styles.toggle} ${checked ? styles.toggleActive : ""}`}
        onClick={() => onChange(!checked)}
      >
        <span />
      </button>
    </div>
  );

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>PLATFORM MANAGEMENT</span>
          <h1>Settings</h1>
          <p>Manage your platform configuration and preferences.</p>
        </div>
      </div>

      <div className={styles.settingsLayout}>
        <aside className={styles.tabs}>
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`${styles.tab} ${
                  activeTab === tab.id ? styles.activeTab : ""
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </aside>

        <section className={styles.content}>
          {activeTab === "general" && (
            <div>
              <div className={styles.sectionHeading}>
                <Globe size={21} />
                <div>
                  <h2>General Settings</h2>
                  <p>Basic information about your platform.</p>
                </div>
              </div>

              <div className={styles.fields}>
                <label>
                  Platform Name
                  <input
                    value={settings.platformName}
                    onChange={(e) =>
                      updateSetting("platformName", e.target.value)
                    }
                  />
                </label>

                <label>
                  Admin Email
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) =>
                      updateSetting("email", e.target.value)
                    }
                  />
                </label>

                <label>
                  Timezone
                  <select
                    value={settings.timezone}
                    onChange={(e) =>
                      updateSetting("timezone", e.target.value)
                    }
                  >
                    <option value="Asia/Bishkek">Asia/Bishkek (UTC+6)</option>
                    <option value="Europe/Moscow">Europe/Moscow</option>
                    <option value="UTC">UTC</option>
                  </select>
                </label>

                <label>
                  Language
                  <select
                    value={settings.language}
                    onChange={(e) =>
                      updateSetting("language", e.target.value)
                    }
                  >
                    <option>English</option>
                    <option>Русский</option>
                    <option>Кыргызча</option>
                  </select>
                </label>
              </div>

              <div className={styles.divider} />

              <Toggle
                label="Event Approval"
                description="Require admin approval before publishing new events."
                checked={settings.eventApproval}
                onChange={(value) => updateSetting("eventApproval", value)}
              />

              <Toggle
                label="User Registration"
                description="Allow new users to create an account."
                checked={settings.userRegistration}
                onChange={(value) => updateSetting("userRegistration", value)}
              />
            </div>
          )}

          {activeTab === "security" && (
            <div>
              <div className={styles.sectionHeading}>
                <ShieldCheck size={21} />
                <div>
                  <h2>Security Settings</h2>
                  <p>Manage account and platform security.</p>
                </div>
              </div>

              <div className={styles.securityCard}>
                <Lock size={22} />
                <div>
                  <strong>Administrator Password</strong>
                  <p>Password changes will be connected to Supabase Auth.</p>
                </div>
                <span className={styles.comingSoon}>Backend required</span>
              </div>

              <div className={styles.securityCard}>
                <ShieldCheck size={22} />
                <div>
                  <strong>Two-Factor Authentication</strong>
                  <p>Add an additional layer of account protection.</p>
                </div>
                <span className={styles.comingSoon}>Backend required</span>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div>
              <div className={styles.sectionHeading}>
                <Bell size={21} />
                <div>
                  <h2>Notification Settings</h2>
                  <p>Choose which platform notifications are enabled.</p>
                </div>
              </div>

              <Toggle
                label="Email Notifications"
                description="Receive important platform updates by email."
                checked={settings.emailNotifications}
                onChange={(value) =>
                  updateSetting("emailNotifications", value)
                }
              />

              <Toggle
                label="Booking Notifications"
                description="Get notified about new bookings."
                checked={settings.bookingNotifications}
                onChange={(value) =>
                  updateSetting("bookingNotifications", value)
                }
              />
            </div>
          )}

          {activeTab === "system" && (
            <div>
              <div className={styles.sectionHeading}>
                <Database size={21} />
                <div>
                  <h2>System Settings</h2>
                  <p>Manage platform availability.</p>
                </div>
              </div>

              <Toggle
                label="Maintenance Mode"
                description="Temporarily disable public access during maintenance."
                checked={settings.maintenanceMode}
                onChange={(value) =>
                  updateSetting("maintenanceMode", value)
                }
              />

              <div className={styles.systemInfo}>
                <div>
                  <Database size={19} />
                  <span>Database</span>
                  <strong>Supabase integration pending</strong>
                </div>
                <div>
                  <Mail size={19} />
                  <span>Email Service</span>
                  <strong>Not configured</strong>
                </div>
              </div>
            </div>
          )}

          <div className={styles.footer}>
            <span>Changes are currently stored locally only.</span>
            <button type="button" onClick={() => window.alert("Demo settings updated. Connect Supabase to persist changes.")}>
              <Save size={17} />
              Save Changes
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminSettings;
