import './FileModals.css';

export function UploadFilesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="upload-modal-title">
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <h2 id="upload-modal-title" className="modal-title">
              Upload Files
            </h2>
            <p className="modal-subtitle">Destination: My Files / Project Alpha</p>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close upload modal"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <div className="upload-modal-dropzone">
            <div className="upload-modal-icon-circle" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <p className="upload-modal-drop-title">Drag &amp; drop files here</p>
            <p className="upload-modal-drop-sub">
              or click below to select from your computer
            </p>
            <button type="button" className="dash-btn-primary">
              Select Files
            </button>
          </div>

          <p className="upload-queue-label">UPLOAD QUEUE (2 FILES)</p>

          <div className="upload-queue-list">
            <div className="upload-queue-item">
              <div className="upload-queue-item-top">
                <span className="upload-queue-filename">Client_Proposal_v2.pdf</span>
                <span className="upload-queue-meta">65% · 3.2 MB</span>
              </div>
              <div className="upload-progress-track">
                <div className="upload-progress-fill" />
              </div>
            </div>

            <div className="upload-queue-error">
              <div>
                <p className="upload-error-name">Large_Video_Export.mp4</p>
                <p className="upload-error-msg">
                  File exceeds 2 GB limit — Retry or Remove
                </p>
              </div>
              <button type="button" className="upload-retry-btn">
                Retry
              </button>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="ws-btn-neutral" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="dash-btn-primary" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

export function DeleteFileModal({ isOpen, file, onClose, onConfirm }) {
  if (!isOpen) return null;

  const fileName = file?.name || 'Q4_Product_Roadmap.pdf';
  const fileMeta = file
    ? `${file.type} · ${file.size} · ${file.status}`
    : 'PDF · 2.4 MB · Shared with 3 collaborators';

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title">
      <div className="modal-card">
        <div className="modal-header">
          <div className="modal-title-row">
            <span className="delete-warning-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </span>
            <h2 id="delete-modal-title" className="modal-title">
              Delete File Permanently?
            </h2>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close delete modal"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <p className="delete-modal-desc">
            You are about to permanently delete this file. Anyone with shared access
            will immediately lose access, and this action cannot be undone.
          </p>

          <div className="delete-file-preview">
            <span className="dash-file-icon-box" aria-hidden="true">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </span>
            <div>
              <p className="delete-file-name">{fileName}</p>
              <p className="delete-file-meta">{fileMeta}</p>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="ws-btn-neutral" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="modal-btn-danger"
            onClick={() => {
              if (onConfirm) onConfirm(file);
              onClose();
            }}
          >
            Delete Permanently
          </button>
        </div>
      </div>
    </div>
  );
}
