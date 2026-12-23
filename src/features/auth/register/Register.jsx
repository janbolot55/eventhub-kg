import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Ticket,
  User,
  Mail,
  LockKeyhole,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import styles from "./Register.module.scss";
import { supabase } from "../../../pages/services/supabase/SupabaseClient";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // 1. Проверка полей
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Заполните все поля.");
      return;
    }

    // 2. Проверка email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Введите корректный email.");
      return;
    }

    // 3. Проверка пароля
    if (password.length < 8) {
      setError("Пароль должен содержать минимум 8 символов.");
      return;
    }

    // 4. Проверка совпадения паролей
    if (password !== confirmPassword) {
      setError("Пароли не совпадают.");
      return;
    }

    // 5. Проверка согласия
    if (!acceptedTerms) {
      setError("Необходимо принять условия использования.");
      return;
    }

    try {
      setLoading(true);

      // 6. Регистрация через Supabase
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: name.trim(),
          },
        },
      });

      if (error) {
        throw error;
      }

      // 7. Обработка результата
      if (data.user && !data.session) {
        setSuccess(
          "Аккаунт создан! Проверьте почту и подтвердите регистрацию.",
        );
      } else if (data.user) {
        setSuccess("Регистрация прошла успешно!");

        setTimeout(() => {
          navigate("/");
        }, 1200);
      }
    } catch (err) {
      setError(err.message || "Не удалось создать аккаунт.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.registerPage}>
      <div className={styles.registerCard}>
        <div className={styles.visualSide}>
          <Link to="/" className={styles.logo}>
            <span>
              <Ticket size={25} />
            </span>
            EventHub <b>KG</b>
          </Link>

          <div className={styles.visualContent}>
            <span className={styles.visualBadge}>
              <Sparkles size={14} /> JOIN THE COMMUNITY
            </span>

            <h1>
              Your next
              <br />
              great story
              <br />
              <span>starts here.</span>
            </h1>

            <p>
              Create your account and unlock a world of unforgettable
              experiences.
            </p>
          </div>

          <div className={styles.visualFooter}>
            <span>DISCOVER. EXPERIENCE. REPEAT.</span>
            <div className={styles.visualLine} />
          </div>
        </div>

        <div className={styles.formSide}>
          <div className={styles.formHeader}>
            <span className={styles.mobileLogo}>
              <Ticket size={22} /> EventHub <b>KG</b>
            </span>

            <span className={styles.welcome}>GET STARTED</span>
            <h2>Create account</h2>
            <p>Fill in your details to join EventHub KG.</p>
          </div>

          <form className={styles.form} onSubmit={handleRegister}>
            <label htmlFor="register-name">Full name</label>

            <div className={styles.inputWrap}>
              <User size={18} />
              <input
                id="register-name"
                type="text"
                placeholder="Your full name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <label htmlFor="register-email">Email address</label>

            <div className={styles.inputWrap}>
              <Mail size={18} />
              <input
                id="register-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <label htmlFor="register-password">Password</label>

            <div className={styles.inputWrap}>
              <LockKeyhole size={18} />
              <input
                id="register-password"
                type="password"
                placeholder="Create a password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <label htmlFor="register-confirm">Confirm password</label>

            <div className={styles.inputWrap}>
              <LockKeyhole size={18} />
              <input
                id="register-confirm"
                type="password"
                placeholder="Repeat your password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <label className={styles.terms}>
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
              />
              <span>
                I agree to the <Link to="/terms">Terms of Service</Link> and{" "}
                <Link to="/privacy">Privacy Policy</Link>.
              </span>
            </label>

            {error && (
              <p className={styles.errorMessage} role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className={styles.successMessage} role="status">
                {success}
              </p>
            )}

            <button
              type="submit"
              className={styles.submitButton}
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create account"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className={styles.formBottom}>
            <p>
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
            <Link to="/" className={styles.backHome}>
              Back to homepage
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Register;
