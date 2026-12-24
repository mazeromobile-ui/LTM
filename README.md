# LTM — Hệ thống chia sẻ tập tin và họp trực tuyến

Nền tảng web tích hợp hỗ trợ lưu trữ, quản lý, chia sẻ tập tin bảo mật và tổ chức họp video trực tuyến thời gian thực.

## Cấu trúc thư mục

```text
LTM/
├── frontend/               # Ứng dụng giao diện người dùng (React + Vite)
│   ├── src/
│   │   ├── components/     # Layout & modal dùng chung (WorkspaceLayout, FileModals)
│   │   ├── pages/          # Các trang chính (Landing, Login, Register, Dashboard, MyFiles, SharedFiles, PersonalProfile)
│   │   ├── App.jsx         # Điều hướng giữa các trang
│   │   └── index.css       # Design tokens & style dùng chung
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

## Công nghệ sử dụng (Frontend)

- **React** (`^19.3.1`)
- **Vite** (`^8.4.0`)
- **oxlint** (`^1.94.0`)

## Hướng dẫn cài đặt & chạy dự án

### 1. Di chuyển vào thư mục `frontend`

```powershell
cd LTM/frontend
```

### 2. Cài đặt thư viện

```powershell
npm install
```

### 3. Chạy môi trường phát triển (Dev Server)

```powershell
npm run dev
```

### 4. Kiểm tra lint và build production

```powershell
npm run lint
npm run build
```

## Các trang & thành phần giao diện hiện có

- **Landing Page** ([LandingPage.jsx](frontend/src/pages/LandingPage.jsx)): Trang giới thiệu tổng quan, hỗ trợ chuyển đổi ngôn ngữ `EN / VI` và điều hướng sang Đăng ký / Đăng nhập.
- **Login Page** ([LoginPage.jsx](frontend/src/pages/LoginPage.jsx)): Trang đăng nhập tài khoản.
- **Register Page** ([RegisterPage.jsx](frontend/src/pages/RegisterPage.jsx)): Trang đăng ký tài khoản mới.
- **Workspace Dashboard** ([DashboardPage.jsx](frontend/src/pages/DashboardPage.jsx)): Bảng điều khiển quản lý tập tin cá nhân, tập tin chia sẻ và cuộc họp sắp tới.
- **My Files** ([MyFilesPage.jsx](frontend/src/pages/MyFilesPage.jsx)): Quản lý thư mục & tập tin cá nhân, kéo-thả upload, lọc/sắp xếp và chuyển chế độ xem `List` / `Grid`.
- **Shared Files** ([SharedFilesPage.jsx](frontend/src/pages/SharedFilesPage.jsx)): Phân tách tab `Shared with Me` / `Shared by Me`, lọc theo quyền truy cập (`Edit`, `View Only`, `Download`).
- **Personal Profile** ([PersonalProfilePage.jsx](frontend/src/pages/PersonalProfilePage.jsx)): Quản lý thông tin cá nhân, ảnh đại diện và phiên đăng nhập (`Log Out`).
- **Layout & Modals dùng chung**:
  - [WorkspaceLayout.jsx](frontend/src/components/WorkspaceLayout.jsx): Header, thanh tìm kiếm, sidebar điều hướng, thẻ `Storage Used` và menu dropdown tài khoản.
  - [FileModals.jsx](frontend/src/components/FileModals.jsx): Modal tải tập tin (`UploadFilesModal`) và hộp thoại xác nhận xóa vĩnh viễn (`DeleteFileModal`).
