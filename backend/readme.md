# Authentication Backend

Express, MongoDB, Mongoose, and JWT authentication API.

## Setup

```bash
npm install
npm run dev
```

## Environment

Copy `.env.example` to `.env` and update the values:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/auth_assignment
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=replace_with_another_long_random_secret
JWT_REFRESH_EXPIRES_IN=7d
JWT_REFRESH_EXPIRES_IN_DAYS=7
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

## Routes

```txt
GET    /health
POST   /api/auth/signup
POST   /api/auth/login
POST   /api/auth/refresh-token
POST   /api/auth/logout
GET    /api/auth/me
```

Signup and login return:

```json
{
  "accessToken": "...",
  "refreshToken": "...",
  "user": {
    "id": "...",
    "name": "...",
    "email": "..."
  }
}
```

Refresh access token:

```json
{
  "refreshToken": "..."
}
```

Logout one session:

```json
{
  "refreshToken": "..."
}
```

Protected routes require:

```txt
Authorization: Bearer <accessToken>
```
