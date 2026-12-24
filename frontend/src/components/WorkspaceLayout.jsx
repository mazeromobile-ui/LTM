import { useState } from 'react';
import '../pages/DashboardPage.css';
import '../pages/WorkspacePages.css';

export default function WorkspaceLayout({
  activeNav,
  onNavigate,
  onBackHome,
  onLogout,
  userEmail = 'alex.morgan@company.com',
  userName = 'Alex Morgan',
  children,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const initials = userName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || 'AM';

  return (
    <div className="dash-page">
      <header className="dash-header">
        <div className="dash-header-left">
          <button
            type="button"
            className="dash-brand"
            onClick={onBackHome}
            aria-label="CollabSpace"
          >
            <span className="dash-brand-icon" aria-hidden="true">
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
            <span className="dash-brand-name">CollabSpace</span>
          </button>

          <div className="dash-search-box">
            <svg
              className="dash-search-icon"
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
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              className="dash-search-input"
              placeholder="Search files, folders, or meetings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search files, folders, or meetings"
            />
          </div>
        </div>

        <div className="dash-header-right">
          <button
            type="button"
            className="dash-notif-btn"
            aria-label="Notifications"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className="dash-notif-dot" aria-hidden="true" />
          </button>

          <div className="user-menu-wrapper">
            <button
              type="button"
              className="dash-user-pill dash-user-pill-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
            >
              <span className="dash-avatar">{initials}</span>
              <span className="dash-user-name">{userName}</span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#6b7280"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {menuOpen && (
              <div className="user-dropdown" role="menu">
                <div className="user-dropdown-header">
                  <span className="user-dropdown-signed">Signed in as</span>
                  <span className="user-dropdown-email">{userEmail}</span>
                </div>
                <div className="user-dropdown-divider" />
                <button
                  type="button"
                  className="user-dropdown-item"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate('profile');
                  }}
                >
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
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span>Personal Profile</span>
                </button>
                <button
                  type="button"
                  className="user-dropdown-item"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                >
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
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                  <span>Account Preferences</span>
                </button>
                <div className="user-dropdown-divider" />
                <button
                  type="button"
                  className="user-dropdown-item user-dropdown-logout"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    if (onLogout) onLogout();
                  }}
                >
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
            )}
          </div>
        </div>
      </header>

      <div className="dash-body">
        <aside className="dash-sidebar" aria-label="Workspace navigation">
          <nav className="dash-nav">
            <button
              type="button"
              className={`dash-nav-item ${activeNav === 'dashboard' ? 'active' : ''}`}
              onClick={() => onNavigate('dashboard')}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
              <span>Dashboard</span>
            </button>

            <button
              type="button"
              className={`dash-nav-item ${activeNav === 'my-files' ? 'active' : ''}`}
              onClick={() => onNavigate('my-files')}
            >
              <svg
                className="dash-nav-icon-amber"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
              <span>My Files</span>
            </button>

            <button
              type="button"
              className={`dash-nav-item ${activeNav === 'shared-files' ? 'active' : ''}`}
              onClick={() => onNavigate('shared-files')}
            >
              <svg
                className="dash-nav-icon-amber"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="2" />
              </svg>
              <span>Shared Files</span>
            </button>

            <button
              type="button"
              className={`dash-nav-item ${activeNav === 'meetings' ? 'active' : ''}`}
              onClick={() => onNavigate('dashboard')}
            >
              <svg
                className="dash-nav-icon-blue"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
              <span>Online Meetings</span>
            </button>

            <button
              type="button"
              className={`dash-nav-item ${activeNav === 'history' ? 'active' : ''}`}
              onClick={() => onNavigate('dashboard')}
            >
              <svg
                className="dash-nav-icon-blue"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <polyline points="12 7 12 12 15 14" />
              </svg>
              <span>Meeting History</span>
            </button>

            <button
              type="button"
              className={`dash-nav-item ${activeNav === 'profile' ? 'active' : ''}`}
              onClick={() => onNavigate('profile')}
            >
              <svg
                className="dash-nav-icon-slate"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>Personal Profile</span>
            </button>
          </nav>

          <div className="dash-storage-card">
            <div className="dash-storage-row">
              <span className="dash-storage-label">Storage Used</span>
              <span className="dash-storage-value">12.4 / 50 GB</span>
            </div>
            <div className="dash-storage-track">
              <div className="dash-storage-fill" />
            </div>
          </div>
        </aside>

        <main className="dash-main">{children}</main>
      </div>
    </div>
  );
}
