import { useState } from 'react';
import WorkspaceLayout from '../components/WorkspaceLayout';

const INITIAL_PROFILE = {
  fullName: 'Alex Morgan',
  email: 'alex.morgan@company.com',
  jobTitle: 'Senior Product Designer',
  department: 'Product & UX',
  bio: 'Designing collaborative file & video workflows.',
};

export default function PersonalProfilePage({ onNavigate, onBackHome, onLogout }) {
  const [form, setForm] = useState(INITIAL_PROFILE);
  const [showSavedToast, setShowSavedToast] = useState(true);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleDiscard = () => {
    setForm(INITIAL_PROFILE);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setShowSavedToast(true);
  };

  return (
    <WorkspaceLayout
      activeNav="profile"
      onNavigate={onNavigate}
      onBackHome={onBackHome}
      onLogout={onLogout}
      userName={form.fullName}
      userEmail={form.email}
    >
      <div className="dash-top-row">
        <div>
          <h1 className="dash-title">Personal Profile</h1>
          <p className="dash-subtitle">
            Manage your personal details, avatar, and account session.
          </p>
        </div>

        <button type="button" className="profile-logout-btn" onClick={onLogout}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          <span>Log Out</span>
        </button>
      </div>

      {showSavedToast && (
        <div className="profile-toast" role="status">
          <div className="profile-toast-left">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span>Profile changes saved successfully.</span>
          </div>
          <button
            type="button"
            className="profile-toast-dismiss"
            onClick={() => setShowSavedToast(false)}
          >
            Dismiss
          </button>
        </div>
      )}

      <section className="profile-card">
        <div className="profile-avatar-row">
          <div className="profile-avatar-left">
            <span className="profile-avatar-lg">AM</span>
            <div>
              <h2 className="profile-name">{form.fullName}</h2>
              <p className="profile-role">
                {form.jobTitle} · Collaboration Team
              </p>
            </div>
          </div>

          <div className="profile-avatar-actions">
            <button type="button" className="ws-btn-neutral">
              Upload New Photo
            </button>
            <button type="button" className="ws-btn-neutral">
              Remove
            </button>
          </div>
        </div>
      </section>

      <section className="profile-card">
        <div className="profile-info-header">
          <h2 className="profile-info-title">Personal Information</h2>
        </div>

        <form onSubmit={handleSave}>
          <div className="profile-form-grid">
            <div className="form-field">
              <label htmlFor="profile-fullname" className="form-label">
                Full Name
              </label>
              <input
                id="profile-fullname"
                type="text"
                className="form-input"
                value={form.fullName}
                onChange={handleChange('fullName')}
              />
            </div>

            <div className="form-field">
              <label htmlFor="profile-email" className="form-label">
                Email Address
              </label>
              <input
                id="profile-email"
                type="email"
                className="form-input"
                value={form.email}
                onChange={handleChange('email')}
              />
            </div>

            <div className="form-field">
              <label htmlFor="profile-job" className="form-label">
                Job Title
              </label>
              <input
                id="profile-job"
                type="text"
                className="form-input"
                value={form.jobTitle}
                onChange={handleChange('jobTitle')}
              />
            </div>

            <div className="form-field">
              <label htmlFor="profile-dept" className="form-label">
                Department
              </label>
              <input
                id="profile-dept"
                type="text"
                className="form-input"
                value={form.department}
                onChange={handleChange('department')}
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="profile-bio" className="form-label">
              Bio / Status Note
            </label>
            <textarea
              id="profile-bio"
              className="profile-textarea"
              value={form.bio}
              onChange={handleChange('bio')}
            />
          </div>

          <div className="profile-form-actions">
            <button
              type="button"
              className="ws-btn-neutral"
              onClick={handleDiscard}
            >
              Discard Changes
            </button>
            <button type="submit" className="dash-btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </section>
    </WorkspaceLayout>
  );
}
