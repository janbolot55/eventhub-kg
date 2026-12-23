import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Send,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";

import { useMain } from "../app/provider/MainProvider";
import { supabase } from "../pages/services/supabase/SupabaseClient";

import styles from "./OrganizerApplication.module.scss";

const initialForm = {
  organization_name: "",
  description: "",
  website: "",
  contact_phone: "",
};

const OrganizerApplication = () => {
  const { user, profile } = useMain();

  const [form, setForm] = useState(initialForm);
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    let active = true;

    const loadApplication = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("organizer_applications")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (!active) return;

      if (error) {
        setError(error.message);
      } else {
        setApplication(data);
      }

      setLoading(false);
    };

    loadApplication();

    return () => {
      active = false;
    };
  }, [user?.id]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!user || profile?.role !== "user" || submitting) return;

    setError("");
    setSubmitting(true);

    const { data, error } = await supabase
      .from("organizer_applications")
      .insert({
        user_id: user.id,
        organization_name: form.organization_name.trim(),
        description: form.description.trim(),
        website: form.website.trim() || null,
        contact_phone: form.contact_phone.trim(),
        status: "pending",
      })
      .select()
      .single();

    if (error) {
      setError(error.message);
    } else {
      setApplication(data);
      setForm(initialForm);
    }

    setSubmitting(false);
  };

  if (loading) {
    return <p>Загрузка...</p>;
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link to="/profile" className={styles.back}>
          <ArrowLeft size={18} />
          Назад в профиль
        </Link>

        <div className={styles.heading}>
          <Building2 size={36} />
          <h1>Стать организатором</h1>
          <p>Подайте заявку на регистрацию организатора.</p>
        </div>

        {error && <div className={styles.error}>{error}</div>}

        {profile?.role !== "user" ? (
          <div className={styles.status}>
            <CheckCircle size={22} />У вас уже есть расширенная роль.
          </div>
        ) : application?.status === "pending" ? (
          <div className={styles.status}>
            <Clock size={24} />
            <h2>Заявка на рассмотрении</h2>
            <p>Ожидайте решения администратора.</p>
          </div>
        ) : application?.status === "approved" ? (
          <div className={styles.status}>
            <CheckCircle size={24} />
            <h2>Заявка одобрена</h2>
            <Link to="/organizer">Панель организатора</Link>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            {application?.status === "rejected" && (
              <div className={styles.error}>
                <XCircle size={20} />
                Заявка отклонена. Можно подать повторно.
              </div>
            )}

            <label>
              Название организации
              <input
                name="organization_name"
                value={form.organization_name}
                onChange={handleChange}
                placeholder="Event Company"
                minLength={2}
                required
              />
            </label>

            <label>
              Описание
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Расскажите о своей организации"
                rows={5}
                required
              />
            </label>

            <label>
              Сайт организации
              <input
                type="url"
                name="website"
                value={form.website}
                onChange={handleChange}
                placeholder="https://example.com"
              />
            </label>

            <label>
              Контактный телефон
              <input
                type="tel"
                name="contact_phone"
                value={form.contact_phone}
                onChange={handleChange}
                placeholder="+996"
                required
              />
            </label>

            <button type="submit" disabled={submitting}>
              <Send size={18} />
              {submitting ? "Отправка..." : "Отправить заявку"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
};

export default OrganizerApplication;
