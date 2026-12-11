# TaskFlow

A full-stack collaborative workspace, project, and task management platform built with **React + Vite** on the frontend and **Node.js + Express + MongoDB** on the backend.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Features](#features)
- [System & Auth Architecture](#system--auth-architecture)
- [Frontend Routes](#frontend-routes)
- [REST API Reference](#rest-api-reference)
- [Database Models](#database-models)
- [Environment Variables](#environment-variables)
- [Getting Started](#getting-started)
- [Scripts](#scripts)

---

## Overview

TaskFlow organizes work around **Workspaces**, **Projects**, and **Tasks**, with role-based member management (`Owner`, `Admin`, `Member`), HTTP-only cookie JWT authentication, OTP email verification, password reset flows, Cloudinary file attachments & profile avatars, and a responsive light/dark UI with GPU-composited skeleton loaders.

---

## Tech Stack

### Client (`client/`)
| Category | Technology |
| :--- | :--- |
| **Framework** | React 19, Vite 8 |
| **Routing** | React Router DOM v7 |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **HTTP Client** | Axios (`withCredentials: true`) |
| **Animations & Scroll** | GSAP (ScrollTrigger), Framer Motion, Lenis |
| **Icons & Toasts** | Lucide React, React Hot Toast |

### Server (`server/`)
| Category | Technology |
| :--- | :--- |
| **Runtime & Framework** | Node.js (ESM), Express 5 |
| **Database & ODM** | MongoDB, Mongoose 9 |
| **Authentication** | JWT (`jsonwebtoken`) in HTTP-only cookies, `bcrypt` |
| **Security & Middleware** | `cors`, `cookie-parser`, `express-rate-limit`, security headers |
| **File Uploads** | Multer, Cloudinary |
| **Email** | `email.service.js` with HTML templates (OTP, reset, password changed) |

---

## Project Structure

```text
TaskFlow/
├── client/
│   ├── index.html                    # Entry HTML with pre-paint theme script & base canvas styles
│   ├── vite.config.js                # Vite + Tailwind v4 + manual chunk splitting
│   ├── .env.example
│   └── src/
│       ├── api/axios.js              # Axios instance (baseURL + withCredentials)
│       ├── components/
│       │   ├── about/                # AboutHero, Features, HowItWorks, ProblemStatement, WorkspacePreview, etc.
│       │   ├── common/               # Loader, Skeleton, Spinner, EmptyState, ThemeToggle
│       │   ├── contact/              # ContactForm, ContactIntro, TopicPicker
│       │   ├── dashboard/            # Sidebar, AppTopbar, HamburgerButton
│       │   ├── home/                 # HeroSection, HeroBoard, DashboardPreview, Features
│       │   ├── pageLayout/           # Navbar, Footer
│       │   └── ui/                   # SmoothScroll (Lenis), ScrollToTop
│       ├── context/                  # AuthContext/Provider, ThemeContext/Provider, WorkspaceContext/Provider
│       ├── css/theme-transition.css  # View Transition feathered circular theme reveal
│       ├── hooks/                    # useAuth, useTheme, useWorkspace, usePrefersReducedMotion
│       ├── layouts/                  # PublicLayout, DashboardLayout
│       ├── pages/
│       │   ├── auth/                 # AuthLayout, Login, Register, VerifyOtp, ForgotPassword, ResetPassword
│       │   ├── overview/             # Overview
│       │   ├── projects/             # Projects, ProjectDetails
│       │   ├── tasks/                # Tasks, TaskDetails
│       │   ├── members/              # Members, MemberDetails
│       │   ├── profile/              # Profile
│       │   ├── home/, about/, pricing/, faq/, contact/, privacy/, terms/, errors/NotFound
│       ├── routes/                   # AppRoutes, ProtectedRoute, GuestRoute
│       ├── services/                 # auth, profile, project, task, workspace services
│       ├── index.css                 # Theme tokens (light/dark), typography, skeleton & spinner animations
│       ├── App.jsx
│       └── main.jsx
│
└── server/
    ├── .env.example
    └── src/
        ├── config/                   # db.js, env.js, mail.js
        ├── controllers/              # auth, profile, workspace, project, task
        ├── middlewares/              # auth.middleware, errorHandler, multer.middleware, rateLimit.middleware
        ├── models/                   # user, workspace, project, task, otp, comment, label, activity, notification
        ├── routes/                   # auth, profile, workspace, project, task
        ├── services/                 # email.service.js
        ├── templates/                # otp, passwordReset, passwordChanged email templates
        ├── utils/                    # ApiError, ApiResponse, asyncHandler, cloudinary, activity, notification
        ├── constants.js
        ├── app.js
        └── index.js
```

---

## Features

- **Authentication & Account Security**
  - Registration with email OTP verification and OTP resend cooldown
  - Login / logout with `accessToken` and `refreshToken` stored in HTTP-only cookies
  - Automatic session restoration (`GET /api/v1/auth/session`) and token refresh
  - Forgot password & token-based password reset with email confirmation
  - Rate-limited auth endpoints (`authRateLimiter`, `loginRateLimiter`, `forgotPasswordLimiter`, `resetPasswordLimiter`)

- **Workspaces & Role-Based Access**
  - Create, switch, update, and delete workspaces
  - Add/remove members and manage roles (`Owner`, `Admin`, `Member`)

- **Projects & Tasks**
  - Create, filter, update, and delete projects (`Planning`, `Active`, `Completed`, `Archived`)
  - Create, filter, assign, update, and delete tasks across stages (`todo`, `inProgress`, `review`, `completed`) and priorities (`low`, `medium`, `high`)
  - Upload and remove Cloudinary-backed task file attachments

- **Profiles & UI Experience**
  - View and edit user profile details and avatar (`multipart/form-data` via Multer + Cloudinary)
  - Light & dark themes with pre-paint anti-flash inline styles and View Transition circular reveal
  - GPU-composited `.tf-skeleton` shimmer loaders across routes, KPI cards, tables, grids, and detail views, respecting `prefers-reduced-motion`

---

## System & Auth Architecture

```mermaid
flowchart LR
    A["React + Vite Client<br/>(Axios withCredentials: true)"] -->|HTTP + Cookies| B["Express 5 API<br/>(/api/v1)"]
    B --> C["Rate Limit & Security Headers"]
    C --> D["verifyJWT Middleware"]
    D --> E["Controllers"]
    E --> F[("MongoDB<br/>(Mongoose 9)")]
    E --> G["Cloudinary<br/>(Avatars & Attachments)"]
    E --> H["Email Service<br/>(OTP & Password Reset)"]
```

---

## Frontend Routes

| Access | Path | Page |
| :--- | :--- | :--- |
| Public | `/` | `Home` |
| Public | `/about`, `/pricing`, `/faq`, `/contact`, `/privacy`, `/terms` | Marketing & Legal Pages |
| Guest Only (`GuestRoute`) | `/login`, `/register`, `/verify-otp`, `/forgot-password`, `/reset-password/:token` | Auth Pages |
| Protected (`ProtectedRoute`) | `/dashboard` | `Overview` |
| Protected | `/dashboard/tasks`, `/dashboard/tasks/:taskId` | `Tasks`, `TaskDetails` |
| Protected | `/dashboard/projects`, `/dashboard/projects/:projectId` | `Projects`, `ProjectDetails` |
| Protected | `/dashboard/members`, `/dashboard/members/:userId` | `Members`, `MemberDetails` |
| Protected | `/dashboard/profile` | `Profile` |
| Fallback | `*` | `NotFound` |

---

## REST API Reference

Base URL: `/api/v1`

### Auth (`/api/v1/auth`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | Public | Register user & send verification OTP |
| `POST` | `/verify-otp` | Public | Verify email OTP |
| `POST` | `/resend-otp` | Public | Resend verification OTP |
| `POST` | `/login` | Public | Authenticate & set HTTP-only JWT cookies |
| `GET` | `/session` | Public | Check current session state |
| `POST` | `/refresh-access-token` | Cookie | Refresh expired access token |
| `POST` | `/logout` | `verifyJWT` | Clear session cookies |
| `POST` | `/forgot-password` | Public | Send password reset email |
| `POST` | `/reset-password/:token` | Public | Reset password with token |

### Workspaces (`/api/v1/workspaces`) — all require `verifyJWT`
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/` | Create workspace |
| `GET` | `/` | List user workspaces |
| `GET` | `/:workspaceId` | Get workspace details |
| `PATCH` | `/:workspaceId` | Update workspace |
| `DELETE` | `/:workspaceId` | Delete workspace |
| `GET` | `/:workspaceId/members` | List workspace members |
| `POST` | `/:workspaceId/members` | Add member to workspace |
| `PATCH` | `/:workspaceId/members/:memberId/role` | Update member role |
| `DELETE` | `/:workspaceId/members/:memberId` | Remove member from workspace |

### Projects (`/api/v1/projects`) — all require `verifyJWT`
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/` | Create project |
| `GET` | `/` | List projects |
| `GET` | `/:projectId` | Get project details |
| `PATCH` | `/:projectId` | Update project |
| `DELETE` | `/:projectId` | Delete project |

### Tasks (`/api/v1/tasks`) — all require `verifyJWT`
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/` | Create task |
| `GET` | `/` | List tasks |
| `GET` | `/:taskId` | Get task details |
| `PATCH` | `/:taskId` | Update task |
| `DELETE` | `/:taskId` | Delete task |
| `POST` | `/:taskId/attachments` | Upload task attachment (`file` multipart field) |
| `DELETE` | `/:taskId/attachments` | Delete task attachment |

### Profile (`/api/v1/profile`) — all require `verifyJWT`
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/me` | Get authenticated user's profile |
| `PATCH` | `/me` | Update profile & optional `avatar` upload |
| `GET` | `/users/:userId` | Get member profile by user ID |

---

## Database Models

Located in `server/src/models/`:
- `user.model.js`
- `workspace.model.js`
- `project.model.js`
- `task.model.js`
- `otp.model.js`
- `comment.model.js`
- `label.model.js`
- `activity.model.js`
- `notification.model.js`

---

## Environment Variables

### Client (`client/.env`)
See [client/.env.example](file:///E:/Work/TaskFlow/client/.env.example):
```env
VITE_API_URL=http://localhost:3000/api/v1
```

### Server (`server/.env`)
See [server/.env.example](file:///E:/Work/TaskFlow/server/.env.example):
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=your_mongodb_uri

ACCESS_TOKEN_SECRET=your_access_token_secret_here
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=your_refresh_token_secret_here
REFRESH_TOKEN_EXPIRY=7d

SERVER_URL=http://localhost:3000/api/v1
FRONTEND_URL=http://localhost:5173
BACKEND_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

RESET_PASSWORD_TOKEN_EXPIRY=900000
MAILEROO_API_KEY=your_maileroo_api_key
EMAIL_FROM_NAME=TaskFlow
EMAIL_FROM=your_verified_sender_email
```

---

## Getting Started

### 1. Start the Backend (`server/`)
```bash
cd server
npm install
cp .env.example .env   # fill in MongoDB, JWT, Cloudinary, and email credentials
npm run dev
```

### 2. Start the Frontend (`client/`)
```bash
cd client
npm install
cp .env.example .env   # points VITE_API_URL to http://localhost:3000/api/v1
npm run dev
```

---

## Scripts

### `client/`
- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle to `client/dist`
- `npm run lint` — Run ESLint across client sources
- `npm run preview` — Preview production build locally

### `server/`
- `npm run dev` — Start Express server with Nodemon (`src/index.js`)
- `npm start` — Start Express server with Node (`src/index.js`)
