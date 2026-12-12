import { useState } from 'react';
import './AuthPages.css';

export default function LoginPage({ onBackHome, onNavigateRegister, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [authNotice, setAuthNotice] = useState(
    'Invalid email or password. Please verify your credentials.'
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@') || password.length < 8) {
      setAuthNotice('Invalid email or password. Please verify your credentials.');
      return;
    }
    setAuthNotice('');
    if (onLoginSuccess) {
      onLoginSuccess({ email, keepSignedIn });
    }
  };

  return (
    <div className="auth-page">
      <header className="auth-header">
        <div className="auth-header-inner">
          <button
            type="button"
            className="auth-brand"
            onClick={onBackHome}
            aria-label="CollabSpace"
          >
            <span className="auth-brand-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="7" r="2.2" stroke="#ffffff" strokeWidth="1.8" />
                <circle cx="7.5" cy="15.5" r="2.2" stroke="#ffffff" strokeWidth="1.8" />
                <circle cx="16.5" cy="15.5" r="2.2" stroke="#ffffff" strokeWidth="1.8" />
                <path
                  d="M10.8 9.1L8.7 13.4M13.2 9.1L15.3 13.4M9.8 15.5H14.2"
                  stroke="#ffffff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="auth-brand-name">CollabSpace</span>
          </button>

          <button type="button" className="auth-back-link" onClick={onBackHome}>
            Back to Home
          </button>
        </div>
      </header>

      <main className="auth-main">
        <section className="auth-card" aria-labelledby="login-title">
          <h1 id="login-title" className="auth-title">
            Sign in to your account
          </h1>
          <p className="auth-subtitle">
            Access your files, shared workspaces, and online meetings.
          </p>

          {authNotice && (
            <div className="auth-notice" role="alert">
              <svg
                className="auth-notice-icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <div>
                <p className="auth-notice-title">Authentication Notice</p>
                <p className="auth-notice-text">{authNotice}</p>
              </div>
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="login-email" className="form-label">
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                className="form-input"
                placeholder="alex.morgan@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
              <p className="form-helper">Enter your registered workspace email</p>
            </div>

            <div className="form-field">
              <label htmlFor="login-password" className="form-label">
                Password
              </label>
              <div className="input-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input form-input-password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
              <p className="form-helper">Minimum 8 characters</p>
            </div>

            <div className="form-options-row">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  className="checkbox-input"
                  checked={keepSignedIn}
                  onChange={(e) => setKeepSignedIn(e.target.checked)}
                />
                <span>Keep me signed in</span>
              </label>

              <button type="button" className="auth-inline-link">
                Forgot password?
              </button>
            </div>

            <button type="submit" className="auth-submit-btn">
              Sign In
            </button>
          </form>

          <hr className="auth-card-divider" />

          <p className="auth-switch-prompt">
            New to CollabSpace?{' '}
            <button
              type="button"
              className="auth-inline-link"
              onClick={onNavigateRegister}
            >
              Create an account
            </button>
          </p>
        </section>
      </main>

      <footer className="auth-footer">
        <div className="auth-footer-inner">
          <span>CollabSpace · Secure Account Management</span>
          <span>Protected by workspace encryption</span>
        </div>
      </footer>
    </div>
  );
}
