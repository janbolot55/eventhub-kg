import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Ticket,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import styles from "./Login.module.scss";
import { supabase } from "../../../pages/services/supabase/SupabaseClient";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Email жана Password аркылуу кирүү
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    console.log("User logged in:", data.user);
  };

  // Google аркылуу кирүү
  const handleGoogleLogin = async () => {
    setError("");

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/`,
      },
    });

    if (error) {
      setError(error.message);
    }
  };

  return (
    <main className={styles.loginPage}>
      <div className={styles.loginCard}>
        <div className={styles.visualSide}>
          <Link to="/" className={styles.logo}>
            <span>
              <Ticket size={25} />
            </span>
            EventHub <b>KG</b>
          </Link>

          <div className={styles.visualContent}>
            <span className={styles.visualBadge}>
              <Sparkles size={14} /> YOUR NEXT EXPERIENCE
            </span>

            <h1>
              Every moment
              <br />
              deserves to be
              <br />
              <span>experienced.</span>
            </h1>

            <p>
              Discover events, meet people and create unforgettable memories
              across Kyrgyzstan.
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

            <span className={styles.welcome}>WELCOME BACK</span>
            <h2>Sign in</h2>
            <p>Enter your details to access your account.</p>
          </div>

          <form className={styles.form} onSubmit={handleLogin}>
            <label htmlFor="login-email">Email address</label>

            <div className={styles.inputWrap}>
              <Mail size={18} />

              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className={styles.passwordHeading}>
              <label htmlFor="login-password">Password</label>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <div className={styles.inputWrap}>
              <LockKeyhole size={18} />

              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className={styles.passwordToggle}
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && <p className={styles.errorMessage}>{error}</p>}

            <label className={styles.remember}>
              <input type="checkbox" />
              <span>Remember me</span>
            </label>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <button
            type="button"
            className={styles.submitButton}
            onClick={handleGoogleLogin}
          >
            Continue with Google
          </button>

          <div className={styles.formBottom}>
            <p>
              Don't have an account? <Link to="/register">Create account</Link>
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

export default Login;
