import { useState } from 'react';
import './AuthPages.css';

export default function RegisterPage({ onBackHome, onNavigateLogin, onRegisterSuccess }) {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !workEmail.includes('@') ||
      password.length < 8 ||
      password !== confirmPassword ||
      !agreedTerms
    ) {
      return;
    }
    if (onRegisterSuccess) {
      onRegisterSuccess({ fullName, workEmail });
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
        <section
          className="auth-card auth-card-register"
          aria-labelledby="register-title"
        >
          <h1 id="register-title" className="auth-title">
            Create your account
          </h1>
          <p className="auth-subtitle">
            Register to upload files, manage permissions, and host video meetings.
          </p>

          <hr className="auth-header-divider" />

          <form
            className="auth-form auth-form-no-top"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-field">
              <label htmlFor="reg-fullname" className="form-label">
                Full name
              </label>
              <input
                id="reg-fullname"
                type="text"
                className="form-input"
                placeholder="Alex Morgan"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="name"
              />
              <p className="form-helper">Full name is required for team collaboration</p>
            </div>

            <div className="form-field">
              <label htmlFor="reg-email" className="form-label">
                Work email
              </label>
              <input
                id="reg-email"
                type="email"
                className="form-input"
                placeholder="alex.morgan@company.com"
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                autoComplete="email"
              />
              <p className="form-helper">Must be a valid email format</p>
            </div>

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="reg-password" className="form-label">
                  Password
                </label>
                <input
                  id="reg-password"
                  type="password"
                  className="form-input"
                  placeholder="Min. 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                />
                <p className="form-helper">Include uppercase &amp; number</p>
              </div>

              <div className="form-field">
                <label htmlFor="reg-confirm-password" className="form-label">
                  Confirm password
                </label>
                <input
                  id="reg-confirm-password"
                  type="password"
                  className="form-input"
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                />
                <p className="form-helper">Passwords must match</p>
              </div>
            </div>

            <label className="checkbox-label">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={agreedTerms}
                onChange={(e) => setAgreedTerms(e.target.checked)}
              />
              <span>
                I agree to the Workspace Terms of Service and Privacy Policy.
              </span>
            </label>

            <button type="submit" className="auth-submit-btn">
              Create Account
            </button>
          </form>

          <hr className="auth-card-divider" />

          <p className="auth-switch-prompt">
            Already have an account?{' '}
            <button
              type="button"
              className="auth-inline-link"
              onClick={onNavigateLogin}
            >
              Sign in
            </button>
          </p>
        </section>
      </main>

      <footer className="auth-footer">
        <div className="auth-footer-inner">
          <span>CollabSpace · Account Registration</span>
          <span>Instant workspace provisioning</span>
        </div>
      </footer>
    </div>
  );
}
