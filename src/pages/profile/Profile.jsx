import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  ShieldCheck,
  CalendarDays,
  LogOut,
  ArrowLeft,
  LayoutDashboard,
  BriefcaseBusiness,
  Building2,
} from "lucide-react";

import { useMain } from "../../app/provider/MainProvider";
import styles from "./Profile.module.scss";

const Profile = () => {
  const { user, logout, profile, profileLoading } = useMain();

  const navigate = useNavigate();

  const fullName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    "EventHub User";

  const email = profile?.email || user?.email || "Email не указан";

  const role = profile?.role || "user";

  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const createdAt = user?.created_at
    ? new Date(user.created_at).toLocaleDateString("ru-RU")
    : "Неизвестно";

  const roleLabels = {
    user: "Пользователь",
    organizer: "Организатор",
    admin: "Администратор",
  };

  const handleLogout = async () => {
    const success = await logout();

    if (success) {
      navigate("/login");
    }
  };

  console.log("PROFILE:", profile);
  console.log("PROFILE LOADING:", profileLoading);
  console.log("ROLE:", profile?.role);

  if (!user) {
    return (
      <main className={styles.profilePage}>
        <div className={styles.emptyState}>
          <UserRound size={48} />

          <h2>Вы не авторизованы</h2>

          <p>Войдите в аккаунт, чтобы открыть профиль.</p>

          <Link to="/login" className={styles.primaryButton}>
            Войти
          </Link>
        </div>
      </main>
    );
  }

  if (profileLoading) {
    return (
      <main className={styles.profilePage}>
        <div className={styles.emptyState}>
          <h2>Загрузка профиля...</h2>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.profilePage}>
      <div className={styles.container}>
        <Link to="/" className={styles.backLink}>
          <ArrowLeft size={18} />
          На главную
        </Link>

        <div className={styles.heading}>
          <span className={styles.eyebrow}>ACCOUNT CENTER</span>
          <h1>Мой профиль</h1>
          <p>Управляйте информацией своего аккаунта EventHub KG.</p>
        </div>

        <section className={styles.profileCard}>
          <div className={styles.cover} />

          <div className={styles.profileContent}>
            <div className={styles.avatar}>{initials}</div>

            <div className={styles.userInfo}>
              <h2>{fullName}</h2>

              <p>{email}</p>

              <span className={styles.status}>
                <ShieldCheck size={15} />
                Аккаунт активен
              </span>
            </div>
          </div>
        </section>

        <section className={styles.detailsCard}>
          <div className={styles.sectionHeading}>
            <h2>Информация аккаунта</h2>
            <p>Основные данные вашей учетной записи.</p>
          </div>

          <div className={styles.detailRow}>
            <div className={styles.detailIcon}>
              <UserRound size={20} />
            </div>

            <div>
              <span>Имя пользователя</span>
              <strong>{fullName}</strong>
            </div>
          </div>

          <div className={styles.detailRow}>
            <div className={styles.detailIcon}>
              <Mail size={20} />
            </div>

            <div>
              <span>Email адрес</span>
              <strong>{email}</strong>
            </div>
          </div>

          <div className={styles.detailRow}>
            <div className={styles.detailIcon}>
              <ShieldCheck size={20} />
            </div>

            <div>
              <span>Роль аккаунта</span>
              <strong>{roleLabels[role] || role}</strong>
            </div>
          </div>

          <div className={styles.detailRow}>
            <div className={styles.detailIcon}>
              <CalendarDays size={20} />
            </div>

            <div>
              <span>Дата регистрации</span>
              <strong>{createdAt}</strong>
            </div>
          </div>

          {/* ADMIN PANEL */}

          {role === "admin" && (
            <Link to="/admin" className={styles.primaryButton}>
              <LayoutDashboard size={18} />
              Панель администратора
            </Link>
          )}

          {/* ORGANIZER PANEL */}

          {role === "organizer" && (
            <Link to="/organizer" className={styles.primaryButton}>
              <BriefcaseBusiness size={18} />
              Панель организатора
            </Link>
          )}
          {role === "user" && (
            <Link to="/become-organizer" className={styles.primaryButton}>
              <Building2 size={18} />
              Стать организатором
            </Link>
          )}

          <button
            type="button"
            className={styles.logoutButton}
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Выйти из аккаунта
          </button>
        </section>
      </div>
    </main>
  );
};

export default Profile;
