import { useState } from 'react';
import './DashboardPage.css';

const RECENT_FILES = [
  {
    id: 1,
    name: 'Q4_Product_Roadmap.pdf',
    visibility: 'Shared',
    size: '2.4 MB',
    updated: 'Today, 10:15 AM',
    type: 'doc',
  },
  {
    id: 2,
    name: 'Architecture_Diagram_v3.png',
    visibility: 'Private',
    size: '4.1 MB',
    updated: 'Yesterday',
    type: 'image',
  },
  {
    id: 3,
    name: 'Sprint_14_Budget.xlsx',
    visibility: 'Shared',
    size: '890 KB',
    updated: 'Nov 29',
    type: 'sheet',
  },
];

const UPCOMING_MEETINGS = [
  {
    id: 'RM-408-912',
    title: 'Design Sync',
    time: '11:30 AM',
    meta: 'Room: RM-408-912 · 6 participants',
    primary: true,
  },
  {
    id: 'RM-112-550',
    title: 'Engineering Review',
    time: '2:00 PM',
    meta: 'Room: RM-112-550 · Host: Dana K.',
    primary: false,
  },
];

export default function DashboardPage({ onBackHome }) {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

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

          <div className="dash-user-pill">
            <span className="dash-avatar">AM</span>
            <span className="dash-user-name">Alex Morgan</span>
          </div>
        </div>
      </header>

      <div className="dash-body">
        <aside className="dash-sidebar" aria-label="Workspace navigation">
          <nav className="dash-nav">
            <button
              type="button"
              className={`dash-nav-item ${activeNav === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveNav('dashboard')}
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
              onClick={() => setActiveNav('my-files')}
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
              onClick={() => setActiveNav('shared-files')}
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
              onClick={() => setActiveNav('meetings')}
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
              onClick={() => setActiveNav('history')}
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
              onClick={() => setActiveNav('profile')}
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

        <main className="dash-main">
          <div className="dash-top-row">
            <div>
              <h1 className="dash-title">Workspace Dashboard</h1>
              <p className="dash-subtitle">
                Overview of your private files, shared workspaces, and upcoming meetings.
              </p>
            </div>

            <div className="dash-action-group">
              <button type="button" className="dash-btn-primary">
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
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                <span>Upload File</span>
              </button>

              <button type="button" className="dash-btn-primary">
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
                  <polygon points="23 7 16 12 23 17 23 7" />
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                </svg>
                <span>Create Meeting</span>
              </button>

              <button type="button" className="dash-btn-outline">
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
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                  <polyline points="10 17 15 12 10 7" />
                  <line x1="15" y1="12" x2="3" y2="12" />
                </svg>
                <span>Join Meeting</span>
              </button>
            </div>
          </div>

          <section className="dash-stats-grid" aria-label="Workspace statistics">
            <article className="dash-stat-card">
              <div className="dash-stat-top">
                <span className="dash-stat-label">My Private Files</span>
                <span className="dash-stat-icon-box" aria-hidden="true">
                  <svg
                    className="dash-nav-icon-amber"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
              </div>
              <p className="dash-stat-value">128</p>
              <p className="dash-stat-meta">12.4 GB total</p>
            </article>

            <article className="dash-stat-card">
              <div className="dash-stat-top">
                <span className="dash-stat-label">Shared Files</span>
                <span className="dash-stat-icon-box" aria-hidden="true">
                  <svg
                    className="dash-nav-icon-amber"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
              </div>
              <p className="dash-stat-value">34</p>
              <p className="dash-stat-meta">19 with you · 15 by you</p>
            </article>

            <article className="dash-stat-card">
              <div className="dash-stat-top">
                <span className="dash-stat-label">Upcoming Meetings</span>
                <span className="dash-stat-icon-box" aria-hidden="true">
                  <svg
                    className="dash-nav-icon-blue"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polygon points="23 7 16 12 23 17 23 7" />
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                  </svg>
                </span>
              </div>
              <p className="dash-stat-value">3</p>
              <p className="dash-stat-meta">Next in 25 mins</p>
            </article>

            <article className="dash-stat-card">
              <div className="dash-stat-top">
                <span className="dash-stat-label">Unread Notifications</span>
                <span className="dash-stat-icon-box" aria-hidden="true">
                  <svg
                    className="dash-nav-icon-slate"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                </span>
              </div>
              <p className="dash-stat-value">5</p>
              <p className="dash-stat-meta">2 shares · 3 meeting invites</p>
            </article>
          </section>

          <section className="dash-content-grid">
            <div className="dash-panel">
              <div className="dash-panel-header">
                <h2 className="dash-panel-title">Recent Files</h2>
                <button type="button" className="dash-panel-link">
                  View all files
                </button>
              </div>

              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead>
                    <tr>
                      <th>File Name</th>
                      <th>Visibility</th>
                      <th>Size</th>
                      <th>Updated</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RECENT_FILES.map((file) => (
                      <tr key={file.id}>
                        <td>
                          <div className="dash-file-cell">
                            <span className="dash-file-icon-box" aria-hidden="true">
                              <svg
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14 2 14 8 20 8" />
                              </svg>
                            </span>
                            <span>{file.name}</span>
                          </div>
                        </td>
                        <td>
                          <span
                            className={`dash-badge ${
                              file.visibility === 'Shared'
                                ? 'dash-badge-shared'
                                : 'dash-badge-private'
                            }`}
                          >
                            {file.visibility}
                          </span>
                        </td>
                        <td>{file.size}</td>
                        <td>{file.updated}</td>
                        <td>
                          <button type="button" className="dash-open-btn">
                            Open
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="dash-panel">
              <div className="dash-panel-header">
                <h2 className="dash-panel-title">Upcoming Meetings</h2>
                <button type="button" className="dash-panel-link">
                  All
                </button>
              </div>

              <div className="dash-meetings-list">
                {UPCOMING_MEETINGS.map((meeting) => (
                  <article key={meeting.id} className="dash-meeting-card">
                    <div className="dash-meeting-top">
                      <h3 className="dash-meeting-title">{meeting.title}</h3>
                      <span
                        className={`dash-time-badge ${
                          meeting.primary ? 'dash-time-primary' : 'dash-time-neutral'
                        }`}
                      >
                        {meeting.time}
                      </span>
                    </div>
                    <p className="dash-meeting-meta">{meeting.meta}</p>
                    <button
                      type="button"
                      className={`dash-lobby-btn ${
                        meeting.primary ? 'dash-lobby-primary' : 'dash-lobby-outline'
                      }`}
                    >
                      Join Lobby
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
