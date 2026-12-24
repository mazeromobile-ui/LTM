import { useState } from 'react';
import WorkspaceLayout from '../components/WorkspaceLayout';

const SHARED_WITH_ME = [
  {
    id: 1,
    name: 'Sprint_14_Budget.xlsx',
    sharedBy: 'Dana Kim',
    permission: 'Edit',
    size: '890 KB',
    date: 'Nov 29, 2026',
    canDownload: true,
  },
  {
    id: 2,
    name: 'Security_Audit_2026.pdf',
    sharedBy: 'Marcus Vance',
    permission: 'View Only',
    size: '5.6 MB',
    date: 'Nov 27, 2026',
    canDownload: false,
  },
  {
    id: 3,
    name: 'Onboarding_Deck_Final.pptx',
    sharedBy: 'Priya Nair',
    permission: 'Download',
    size: '11.2 MB',
    date: 'Nov 20, 2026',
    canDownload: true,
  },
];

const SHARED_BY_ME = [
  {
    id: 101,
    name: 'Q4_Product_Roadmap.pdf',
    sharedBy: 'You (3 collaborators)',
    permission: 'Edit',
    size: '2.4 MB',
    date: 'Dec 01, 2026',
    canDownload: true,
  },
];

export default function SharedFilesPage({ onNavigate, onBackHome, onLogout }) {
  const [activeTab, setActiveTab] = useState('with-me');
  const [permissionFilter, setPermissionFilter] = useState('All');

  const sourceList = activeTab === 'with-me' ? SHARED_WITH_ME : SHARED_BY_ME;
  const filteredFiles =
    permissionFilter === 'All'
      ? sourceList
      : sourceList.filter((item) => item.permission === permissionFilter);

  return (
    <WorkspaceLayout
      activeNav="shared-files"
      onNavigate={onNavigate}
      onBackHome={onBackHome}
      onLogout={onLogout}
    >
      <div className="dash-top-row">
        <div>
          <h1 className="dash-title">Shared Files</h1>
          <p className="dash-subtitle">
            Distinguish files shared with you from files you shared with others, and inspect access permissions.
          </p>
        </div>
      </div>

      <div className="ws-tabs-row">
        <div className="ws-tabs" role="tablist" aria-label="Shared files tabs">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'with-me'}
            className={`ws-tab ${activeTab === 'with-me' ? 'active' : ''}`}
            onClick={() => setActiveTab('with-me')}
          >
            Shared with Me (19)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'by-me'}
            className={`ws-tab ${activeTab === 'by-me' ? 'active' : ''}`}
            onClick={() => setActiveTab('by-me')}
          >
            Shared by Me (15)
          </button>
        </div>

        <select
          className="ws-filter-select"
          value={permissionFilter}
          onChange={(e) => setPermissionFilter(e.target.value)}
          aria-label="Filter by permission"
        >
          <option value="All">Permission: All</option>
          <option value="Edit">Permission: Edit</option>
          <option value="View Only">Permission: View Only</option>
          <option value="Download">Permission: Download</option>
        </select>
      </div>

      <div className="dash-panel">
        <div className="dash-table-wrap">
          <table className="dash-table">
            <thead>
              <tr>
                <th>File Name</th>
                <th>Shared By</th>
                <th>Your Permission</th>
                <th>Size</th>
                <th>Shared Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFiles.map((file) => (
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
                      <button type="button" className="ws-file-link">
                        {file.name}
                      </button>
                    </div>
                  </td>
                  <td>{file.sharedBy}</td>
                  <td>
                    <span
                      className={`dash-badge ${
                        file.permission === 'View Only'
                          ? 'dash-badge-private'
                          : 'ws-badge-amber'
                      }`}
                    >
                      {file.permission}
                    </span>
                  </td>
                  <td>{file.size}</td>
                  <td>{file.date}</td>
                  <td>
                    <div className="ws-row-actions">
                      <button type="button" className="dash-open-btn">
                        Preview
                      </button>
                      {file.canDownload && (
                        <button type="button" className="ws-action-outline">
                          Download
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="ws-state-box">
        <p className="ws-state-title">Empty Shared Files State</p>
        <p className="ws-state-desc">No files have been shared with you yet.</p>
      </div>
    </WorkspaceLayout>
  );
}
