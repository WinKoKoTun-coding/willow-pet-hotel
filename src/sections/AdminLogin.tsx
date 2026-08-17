import { type FormEvent, useState } from "react";
import { LockKeyhole, PawPrint } from "lucide-react";

const ADMIN_EMAIL = "admin@willow.local";
const ADMIN_PASSWORD = "willow123";
export const ADMIN_SESSION_KEY = "willow-admin-session";

export function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      window.localStorage.setItem(ADMIN_SESSION_KEY, "true");
      window.location.href = "/admin/bookings";
      return;
    }

    setError("Email or password is not correct.");
  }

  return (
    <main className="admin-page">
      <section className="admin-login-panel" aria-labelledby="admin-login-title">
        <a className="brand-mark" href="/" aria-label="Back to Willow Pet Hotel">
          <span className="brand-icon">
            <PawPrint size={22} aria-hidden="true" />
          </span>
          <span>Willow Admin</span>
        </a>
        <div>
          <p className="eyebrow">Admin Login</p>
          <h1 id="admin-login-title">Confirm booking requests.</h1>
          <p>Use the demo admin account to review pending stays saved from the booking form.</p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <label>
            Admin email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="username"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
            />
          </label>
          {error ? <span className="field-error">{error}</span> : null}
          <button className="button button-primary form-submit" type="submit">
            <LockKeyhole size={18} aria-hidden="true" />
            Log In
          </button>
        </form>

        <p className="admin-demo-note">
          Demo login: admin@willow.local / willow123
        </p>
      </section>
    </main>
  );
}
