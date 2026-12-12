import { useState } from 'react';
import './LandingPage.css';

const COPY = {
  en: {
    cloudFiles: 'Cloud Files',
    onlineMeetings: 'Online Meetings',
    titleLine1: 'Unified Workspace for',
    titleLine2: 'Cloud File Management',
    titleLine3: 'and Online Video Meetings',
    description:
      'An integrated web platform built for teams to store and organize files, control secure file sharing and access permissions, host real-time online video meetings, and share files and messages seamlessly during live sessions.',
    footerNote:
      "Please register or sign in to access the application's file management and online meeting features.",
    register: 'Register',
    login: 'Login',
  },
  vi: {
    cloudFiles: 'Lưu trữ đám mây',
    onlineMeetings: 'Họp trực tuyến',
    titleLine1: 'Không gian làm việc hợp nhất cho',
    titleLine2: 'Quản lý tập tin đám mây',
    titleLine3: 'và Họp video trực tuyến',
    description:
      'Nền tảng web tích hợp dành cho nhóm để lưu trữ và sắp xếp tập tin, kiểm soát chia sẻ bảo mật và phân quyền truy cập, tổ chức họp video trực tuyến thời gian thực, đồng thời chia sẻ tập tin và tin nhắn mượt mà ngay trong phiên họp.',
    footerNote:
      'Vui lòng đăng ký hoặc đăng nhập để sử dụng các tính năng quản lý tập tin và họp trực tuyến của ứng dụng.',
    register: 'Đăng ký',
    login: 'Đăng nhập',
  },
};

export default function LandingPage({ onNavigateRegister, onNavigateLogin }) {
  const [lang, setLang] = useState('en');
  const t = COPY[lang];

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'vi' : 'en'));
  };

  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="landing-header-inner">
          <a href="/" className="brand-link" aria-label="Linkora">
            <span className="brand-icon" aria-hidden="true">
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
            <span className="brand-name">Linkora</span>
          </a>

          <nav className="header-actions" aria-label="Primary navigation">
            <button
              type="button"
              className="btn-lang"
              onClick={toggleLanguage}
              aria-label="Switch language between English and Vietnamese"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span>EN / VI</span>
            </button>

            <button
              type="button"
              className="btn-register"
              onClick={onNavigateRegister}
            >
              {t.register}
            </button>

            <button
              type="button"
              className="btn-login"
              onClick={onNavigateLogin}
            >
              {t.login}
            </button>
          </nav>
        </div>
      </header>

      <main className="landing-main">
        <section className="hero-card" aria-labelledby="hero-title">
          <div className="feature-pills">
            <span className="feature-pill">
              <svg
                className="pill-icon pill-icon-folder"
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
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
              <span>{t.cloudFiles}</span>
            </span>

            <span className="feature-pill">
              <svg
                className="pill-icon pill-icon-video"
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
              <span>{t.onlineMeetings}</span>
            </span>
          </div>

          <h1 id="hero-title" className="hero-title">
            {t.titleLine1}
            <br />
            {t.titleLine2}
            <br />
            {t.titleLine3}
          </h1>

          <p className="hero-description">{t.description}</p>

          <hr className="hero-divider" />

          <p className="hero-footer-note">{t.footerNote}</p>
        </section>
      </main>
    </div>
  );
}
