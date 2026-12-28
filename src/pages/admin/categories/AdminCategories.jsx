import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Music,
  Trophy,
  Palette,
  Mountain,
  Drama,
  Tags,
  CalendarDays,
  Users,
  Pencil,
  Trash2,
  RefreshCw,
} from "lucide-react";

import { supabase } from "../../../pages/services/supabase/SupabaseClient";
import styles from "./AdminCategories.module.scss";

const icons = {
  Music,
  Trophy,
  Palette,
  Mountain,
  Drama,
  Tags,
};

const colors = ["purple", "orange", "pink", "green", "blue"];

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("purple");
  const [icon, setIcon] = useState("Tags");
  const [status, setStatus] = useState("Active");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // LOAD CATEGORIES
  const loadCategories = async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("categories")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setCategories(data ?? []);
    } catch (err) {
      setError(err.message || "Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // RESET FORM
  const resetForm = () => {
    setName("");
    setDescription("");
    setColor("purple");
    setIcon("Tags");
    setStatus("Active");
    setEditingId(null);
    setShowForm(false);
  };

  // CREATE / UPDATE
  const saveCategory = async (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    setSaving(true);
    setError("");

    const categoryData = {
      name: name.trim(),
      description: description.trim(),
      color,
      icon,
      status,
    };

    try {
      let result;

      if (editingId !== null) {
        result = await supabase
          .from("categories")
          .update(categoryData)
          .eq("id", editingId)
          .select()
          .single();
      } else {
        result = await supabase
          .from("categories")
          .insert(categoryData)
          .select()
          .single();
      }

      if (result.error) throw result.error;

      resetForm();
      await loadCategories();
    } catch (err) {
      setError(err.message || "Failed to save category");
    } finally {
      setSaving(false);
    }
  };

  // EDIT
  const editCategory = (category) => {
    setEditingId(category.id);
    setName(category.name);
    setDescription(category.description || "");
    setColor(category.color || "purple");
    setIcon(category.icon || "Tags");
    setStatus(category.status || "Active");
    setError("");
    setShowForm(true);
  };

  // DELETE
  const deleteCategory = async (id) => {
    const confirmed = window.confirm("Delete this category?");

    if (!confirmed) return;

    setSaving(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("categories")
        .delete()
        .eq("id", id)
        .select("id")
        .single();

      if (error) throw error;

      setCategories((prev) => prev.filter((item) => item.id !== data.id));

      if (editingId === id) resetForm();
    } catch (err) {
      setError(err.message || "Failed to delete category");
    } finally {
      setSaving(false);
    }
  };

  // SEARCH
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>CONTENT MANAGEMENT</span>

          <h1>Categories</h1>

          <p>Organize and manage event categories.</p>
        </div>

        <div className={styles.formActions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={loadCategories}
            disabled={loading || saving}
          >
            <RefreshCw size={18} />
          </button>

          <button
            type="button"
            className={styles.addButton}
            disabled={saving}
            onClick={() => {
              resetForm();
              setError("");
              setShowForm(true);
            }}
          >
            <Plus size={18} />
            Add Category
          </button>
        </div>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {showForm && (
        <form className={styles.form} onSubmit={saveCategory}>
          <h2>{editingId !== null ? "Edit Category" : "Create Category"}</h2>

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

          <select value={icon} onChange={(e) => setIcon(e.target.value)}>
            {Object.keys(icons).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select value={color} onChange={(e) => setColor(e.target.value)}>
            {colors.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <div className={styles.formActions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={resetForm}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={styles.addButton}
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingId !== null
                  ? "Save Changes"
                  : "Create"}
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
          <span>Inactive Categories</span>
          <strong>
            {categories.filter((item) => item.status === "Inactive").length}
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

        {loading ? (
          <p className={styles.empty}>Loading categories...</p>
        ) : (
          <div className={styles.grid}>
            {filteredCategories.map((category) => {
              const Icon = icons[category.icon] || Tags;

              return (
                <article className={styles.categoryCard} key={category.id}>
                  <div className={styles.cardTop}>
                    <div
                      className={`${styles.categoryIcon} ${styles[category.color] || ""}`}
                    >
                      <Icon size={23} />
                    </div>

                    <div className={styles.formActions}>
                      <button
                        type="button"
                        className={styles.moreButton}
                        onClick={() => editCategory(category)}
                        disabled={saving}
                        aria-label="Edit category"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        className={styles.moreButton}
                        onClick={() => deleteCategory(category.id)}
                        disabled={saving}
                        aria-label="Delete category"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>

                  <h3>{category.name}</h3>

                  <p>{category.description || "No description"}</p>

                  <div className={styles.cardBottom}>
                    <span
                      className={`${styles.status} ${
                        category.status === "Active"
                          ? styles.active
                          : styles.inactive
                      }`}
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
        )}
      </section>
    </div>
  );
};

export default AdminCategories;
