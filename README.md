
# Fullstack Chat App


<img width="800" height="450" alt="VideoProject4-ezgif com-speed" src="https://github.com/user-attachments/assets/a373bb43-9624-495e-be92-e8c7f3160157" />


A real-time chat application built as a full-stack project: JWT authentication, live messaging via WebSockets, and a Dockerized dev environment.

🔗 **Live demo:** _[coming soon]_
📄 **API docs (Swagger):** _[coming soon]_

## Features

- User registration and login with JWT-based authentication
- Passwords hashed with bcrypt
- Real-time one-to-one messaging via Socket.IO
- Contact list with active chat selection
- Fully containerized with Docker Compose (frontend, backend, database)
- API documented with Swagger

## Tech Stack

**Frontend**
- Next.js (App Router) + React + TypeScript
- SCSS Modules
- Axios (with auth interceptor)
- Socket.IO client
- TanStack React Query

**Backend**
- NestJS
- JWT (`@nestjs/jwt`)
- bcrypt
- Swagger (`@nestjs/swagger`)

**Infra**
- Docker / Docker Compose

## Getting Started

### Prerequisites
- Docker and Docker Compose installed

### Run locally

```bash
git clone https://github.com/valerij0412/fullstack-chat-app.git
cd fullstack-chat-app
docker compose up --build
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:4000/api](http://localhost:4000/api)
- Swagger docs: [http://localhost:4000/api/docs](http://localhost:4000/api/docs)

## API Overview

| Method | Endpoint            | Description                  |
|--------|---------------------|-------------------------------|
| POST   | `/api/users`         | Register a new user           |
| POST   | `/api/auth/login`    | Log in and receive a JWT       |

## Project Structure
frontend/
src/
app/ # Next.js routes (login, register, chat)
components/ # UI components
hooks/ # Custom hooks (e.g. useTestData)
lib/ # API client, React Query setup
types/ # Shared TypeScript types
backend/
src/
auth/ # AuthModule, AuthService, AuthController
users/ # UserService, LoginDto


## Author

Built as part of the [Valeriy Kolpachov](https://github.com/valerij0412/fullstack-chat-app) full-stack development.
