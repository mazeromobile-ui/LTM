import { useState } from 'react';
import WorkspaceLayout from '../components/WorkspaceLayout';
import { UploadFilesModal, DeleteFileModal } from '../components/FileModals';

const INITIAL_FILES = [
  {
    id: 1,
    name: 'Design Specifications',
    type: 'Folder',
    size: '14 items',
    uploadDate: 'Nov 24, 2026',
    status: 'Private',
    isFolder: true,
    sharedCount: 0,
  },
  {
    id: 2,
    name: 'Q4_Product_Roadmap.pdf',
    type: 'PDF',
    size: '2.4 MB',
    uploadDate: 'Dec 01, 2026',
    status: 'Shared (3)',
    isFolder: false,
    sharedCount: 3,
  },
  {
    id: 3,
    name: 'Architecture_Diagram_v3.png',
    type: 'PNG Image',
    size: '4.1 MB',
    uploadDate: 'Nov 30, 2026',
    status: 'Private',
    isFolder: false,
    sharedCount: 0,
  },
];

export default function MyFilesPage({ onNavigate, onBackHome, onLogout }) {
  const [files, setFiles] = useState(INITIAL_FILES);
  const [filterText, setFilterText] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  const [viewMode, setViewMode] = useState('list');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const visibleFiles = files.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(filterText.toLowerCase());
    const matchesType =
      typeFilter === 'All' || item.type.toLowerCase().includes(typeFilter.toLowerCase());
    return matchesSearch && matchesType;
  });

  const handleConfirmDelete = (target) => {
    if (!target) return;
    setFiles((prev) => prev.filter((item) => item.id !== target.id));
  };

  return (
    <WorkspaceLayout
      activeNav="my-files"
      onNavigate={onNavigate}
      onBackHome={onBackHome}
      onLogout={onLogout}
    >
      <div className="ws-breadcrumb">
        <span>My Files</span>
        <span>/</span>
        <span className="ws-breadcrumb-current">Project Alpha</span>
      </div>

      <div className="dash-top-row">
        <div>
          <h1 className="dash-title">My Files (Private &amp; Owned)</h1>
        </div>

        <div className="dash-action-group">
          <button type="button" className="ws-btn-neutral">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#d97706"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
            </svg>
            <span>New Folder</span>
          </button>

          <button
            type="button"
            className="dash-btn-primary"
            onClick={() => setUploadModalOpen(true)}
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
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <span>Upload Files</span>
          </button>
        </div>
      </div>

      <div className="myfiles-dropzone">
        <div className="myfiles-dropzone-left">
          <span className="myfiles-dropzone-icon" aria-hidden="true">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </span>
          <div>
            <p className="myfiles-dropzone-title">Drag and drop files here to upload</p>
            <p className="myfiles-dropzone-sub">
              Supports PDF, DOCX, XLSX, PNG, MP4 up to 2 GB per file.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="dash-btn-outline"
          onClick={() => setUploadModalOpen(true)}
        >
          Browse Computer
        </button>
      </div>

      <div className="myfiles-toolbar">
        <div className="myfiles-toolbar-left">
          <div className="myfiles-filter-input-wrap">
            <svg
              className="myfiles-filter-icon"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
            <input
              type="text"
              className="myfiles-filter-input"
              placeholder="Filter current folder..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              aria-label="Filter current folder"
            />
          </div>

          <select
            className="myfiles-select"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by type"
          >
            <option value="All">Type: All</option>
            <option value="Folder">Type: Folder</option>
            <option value="PDF">Type: PDF</option>
            <option value="PNG">Type: PNG Image</option>
          </select>

          <select
            className="myfiles-select"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            aria-label="Sort files"
          >
            <option value="newest">Sort: Upload Date (Newest)</option>
            <option value="oldest">Sort: Upload Date (Oldest)</option>
            <option value="name">Sort: Name (A-Z)</option>
          </select>
        </div>

        <div className="myfiles-view-toggle" role="group" aria-label="View mode">
          <button
            type="button"
            className={`myfiles-view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            List
          </button>
          <button
            type="button"
            className={`myfiles-view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            Grid
          </button>
        </div>
      </div>

      <div className="dash-panel">
        <div className="dash-table-wrap">
          <table className="dash-table">
            <thead>
              <tr>
                <th style={{ width: '36px' }}>
                  <input type="checkbox" aria-label="Select all files" />
                </th>
                <th>File Name</th>
                <th>Type</th>
                <th>Size</th>
                <th>Upload Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleFiles.map((file) => (
                <tr key={file.id}>
                  <td>
                    <input type="checkbox" aria-label={`Select ${file.name}`} />
                  </td>
                  <td>
                    <div className="dash-file-cell">
                      <span className="dash-file-icon-box" aria-hidden="true">
                        {file.isFolder ? (
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                          </svg>
                        ) : (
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
                        )}
                      </span>
                      {file.isFolder ? (
                        <span className="ws-file-bold">{file.name}</span>
                      ) : (
                        <button type="button" className="ws-file-link">
                          {file.name}
                        </button>
                      )}
                    </div>
                  </td>
                  <td>{file.type}</td>
                  <td>{file.size}</td>
                  <td>{file.uploadDate}</td>
                  <td>
                    <span
                      className={`dash-badge ${
                        file.sharedCount > 0 ? 'ws-badge-amber' : 'dash-badge-private'
                      }`}
                    >
                      {file.status}
                    </span>
                  </td>
                  <td>
                    <div className="ws-row-actions">
                      {!file.isFolder && (
                        <button type="button" className="dash-open-btn">
                          Download
                        </button>
                      )}
                      <button type="button" className="ws-action-outline">
                        {file.sharedCount > 0 ? 'Permissions' : 'Share'}
                      </button>
                      <button
                        type="button"
                        className="ws-action-danger"
                        onClick={() => setDeleteTarget(file)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="ws-states-grid-2">
        <div className="ws-state-box">
          <p className="ws-state-title">Empty Folder State</p>
          <p className="ws-state-desc">
            No files in this folder yet. Drag files above or click Upload Files.
          </p>
        </div>

        <div className="ws-state-box">
          <p className="ws-state-title">Loading State</p>
          <p className="ws-state-desc">
            Skeleton rows displayed while syncing file list.
          </p>
        </div>
      </div>

      <UploadFilesModal
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
      />

      <DeleteFileModal
        isOpen={Boolean(deleteTarget)}
        file={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </WorkspaceLayout>
  );
}
