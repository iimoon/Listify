# Listify

A responsive, full-stack task management application built with the MERN stack and TypeScript. Listify provides a clean workspace for organizing daily tasks, managing routines, and tracking progress.

Developed as part of the Pokak Technologies machine test.

## Live Demo

- Application: https://listify-hazel-seven.vercel.app
- API Health: https://listify-api-phi.vercel.app/api/health

## Features

### Authentication

- User registration, login, and logout
- JWT authentication using HTTP-only cookies
- Protected routes and persistent sessions
- User-specific task isolation

### Task Management

- Create, view, edit, and delete tasks
- Mark tasks as pending or completed
- Search tasks by title and description
- Filter tasks by status, category, and date
- Calendar with task indicators
- Custom categories and task colors
- Configurable repeat preferences

### User Experience

- Responsive desktop and mobile layouts
- Interface based on the provided Figma design
- Light and dark themes with persistent preferences
- Toast notifications
- Loading, empty, and error states
- Form validation

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios
- React Hook Form
- Zod
- Lucide React
- React Toastify

### Backend

- Node.js
- Express.js
- TypeScript
- MongoDB Atlas
- Mongoose
- JSON Web Token
- bcrypt
- Zod
- Helmet
- Express Rate Limit

### Deployment

- Vercel — Frontend and Backend
- MongoDB Atlas — Database
- GitHub — Version Control

## Architecture

The application follows a client-server architecture with
separate frontend and backend deployments.

```mermaid
flowchart TD
    A[React Client] -->|Same-origin API requests| B[Vercel Rewrite]
    B --> C[Express REST API]
    C --> D[Security and Authentication Middleware]
    D --> E[Controllers]
    E --> F[Mongoose]
    F --> G[(MongoDB Atlas)]
```

The frontend proxies API requests through Vercel rewrites,
allowing cookie-based authentication without relying on
cross-site cookies.

## Project Structure

```text
listify/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── constants/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   └── vercel.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── app.ts
│   │   └── server.ts
│   └── .env.example
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 22 or later
- npm
- MongoDB instance or MongoDB Atlas account

### Clone the repository

```bash
git clone https://github.com/iimoon/Listify.git
cd Listify
```

### Backend Setup

```bash
cd server
npm ci
```

Create a `.env` file using `.env.example` as a reference.

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
```

The JWT secret must contain at least 32 characters.

Start the development server:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd client
npm ci
npm run dev
```

The application will be available at:

http://localhost:5173

The Vite development proxy forwards API requests to
the backend running on port 5000.

## API Endpoints

### Authentication

| Method | Endpoint           | Description           |
| ------ | ------------------ | --------------------- |
| POST   | /api/auth/register | Register a user       |
| POST   | /api/auth/login    | Authenticate a user   |
| POST   | /api/auth/logout   | Clear session cookie  |
| GET    | /api/auth/me       | Retrieve current user |

### Tasks

| Method | Endpoint       | Description              |
| ------ | -------------- | ------------------------ |
| GET    | /api/tasks     | Retrieve user tasks      |
| POST   | /api/tasks     | Create a task            |
| GET    | /api/tasks/:id | Retrieve a specific task |
| PATCH  | /api/tasks/:id | Update a task            |
| DELETE | /api/tasks/:id | Delete a task            |

All task endpoints require authentication.

### Health Check

| Method | Endpoint    | Description            |
| ------ | ----------- | ---------------------- |
| GET    | /api/health | Check API availability |

## Security

- Password hashing using bcrypt
- JWT authentication with explicit HS256 verification
- HTTP-only session cookies
- Secure cookies in production
- SameSite cookie protection
- Origin verification for state-changing requests
- Authentication and API rate limiting
- Helmet security headers
- Request body size limits
- Server-side input validation
- Resource ownership checks
- Environment variable validation
- Centralized error handling

## Production Builds

Frontend:

```bash
cd client
npm run lint
npm run build
```

Backend:

```bash
cd server
npm run typecheck
npm run build
```

## Implementation Notes

- Repeat preferences are configurable and persisted.
  Automatic generation of recurring task instances is
  outside the current implementation scope.
- Social authentication icons are included to match the
  provided design. Authentication uses email and password.
- Rate limiting uses instance-local memory. A distributed
  rate-limit store would be suitable for larger deployments.

## Author

Ayman

GitHub: https://github.com/iimoon
