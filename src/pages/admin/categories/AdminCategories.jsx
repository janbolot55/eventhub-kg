import { useState } from "react";
import {
  Search,
  Plus,
  Music,
  Trophy,
  Palette,
  Mountain,
  Drama,
  MoreVertical,
  Tags,
  CalendarDays,
  Users,
} from "lucide-react";
import styles from "./AdminCategories.module.scss";

const initialCategories = [
  {
    id: 1,
    name: "Music",
    description: "Concerts and music festivals",
    events: 24,
    color: "purple",
    icon: Music,
    status: "Active",
  },
  {
    id: 2,
    name: "Sports",
    description: "Sports competitions and tournaments",
    events: 18,
    color: "orange",
    icon: Trophy,
    status: "Active",
  },
  {
    id: 3,
    name: "Art & Culture",
    description: "Art exhibitions and cultural events",
    events: 12,
    color: "pink",
    icon: Palette,
    status: "Active",
  },
  {
    id: 4,
    name: "Outdoor",
    description: "Nature trips and outdoor activities",
    events: 9,
    color: "green",
    icon: Mountain,
    status: "Active",
  },
  {
    id: 5,
    name: "Theatre",
    description: "Theatre and performing arts",
    events: 7,
    color: "blue",
    icon: Drama,
    status: "Inactive",
  },
];

const AdminCategories = () => {
  const [categories, setCategories] = useState(initialCategories);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase()),
  );

  const addCategory = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setCategories((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: name.trim(),
        description: description.trim(),
        events: 0,
        color: "purple",
        icon: Tags,
        status: "Active",
      },
    ]);

    setName("");
    setDescription("");
    setShowForm(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>CONTENT MANAGEMENT</span>
          <h1>Categories</h1>
          <p>Organize and manage event categories.</p>
        </div>

        <button
          className={styles.addButton}
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      {showForm && (
        <form className={styles.form} onSubmit={addCategory}>
          <h2>Create Category</h2>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Category name"
            required
          />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description"
          />
          <div className={styles.formActions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
            <button type="submit" className={styles.addButton}>
              Create
            </button>
          </div>
        </form>
      )}

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <Tags />
          <span>Total Categories</span>
          <strong>{categories.length}</strong>
        </div>
        <div className={styles.statCard}>
          <CalendarDays />
          <span>Total Events</span>
          <strong>
            {categories.reduce((sum, item) => sum + item.events, 0)}
          </strong>
        </div>
        <div className={styles.statCard}>
          <Users />
          <span>Active Categories</span>
          <strong>
            {categories.filter((item) => item.status === "Active").length}
          </strong>
        </div>
      </div>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <h2>All Categories</h2>
            <p>Manage categories available on the platform.</p>
          </div>

          <div className={styles.search}>
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search categories..."
            />
          </div>
        </div>

        <div className={styles.grid}>
          {filteredCategories.map((category) => {
            const Icon = category.icon;

            return (
              <article className={styles.categoryCard} key={category.id}>
                <div className={styles.cardTop}>
                  <div
                    className={`${styles.categoryIcon} ${styles[category.color]}`}
                  >
                    <Icon size={23} />
                  </div>
                  <button
                    className={styles.moreButton}
                    aria-label={`More actions for ${category.name}`}
                  >
                    <MoreVertical size={19} />
                  </button>
                </div>

                <h3>{category.name}</h3>
                <p>{category.description}</p>

                <div className={styles.cardBottom}>
                  <span>{category.events} Events</span>
                  <span
                    className={`${styles.status} ${category.status === "Active" ? styles.active : styles.inactive}`}
                  >
                    {category.status}
                  </span>
                </div>
              </article>
            );
          })}

          {filteredCategories.length === 0 && (
            <p className={styles.empty}>No categories found.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default AdminCategories;
