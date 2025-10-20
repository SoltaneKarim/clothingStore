# Clothing Store - Backend (minimal)

This is a minimal Express + Mongoose backend providing JWT-based auth endpoints for the clothing-store project.

Setup

1. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. cd into `server` and run `npm install`.
3. Run `npm run dev` to start the server with `nodemon`.

Endpoints

- POST /api/auth/register { name, email, password } -> { token, user }
- POST /api/auth/login { email, password } -> { token, user }
- GET /api/auth/me (Bearer token) -> { user }

Refresh token flow

- POST /api/auth/refresh -> rotates refresh token (sent/received as HttpOnly cookie) and returns new access token { token }
- POST /api/auth/logout -> clears refresh cookie and revokes it server-side

The refresh token is stored server-side on the user document and also set as an HttpOnly cookie on the path `/api/auth/refresh`. The frontend uses `fetch(..., { credentials: 'include' })` to allow the cookie to be set and sent.

Testing with frontend

1. Start backend and frontend (frontend must run on the origin set in `FRONTEND_URL` or change `FRONTEND_URL` in `.env`).
2. Register or login using the frontend UI; the browser should receive an HttpOnly `refreshToken` cookie and the frontend will store the short-lived access token in localStorage.
3. When the access token expires, the frontend calls `/api/auth/refresh` with credentials to obtain a new access token.


Examples (PowerShell)

Register:
```
Invoke-RestMethod -Method Post -Uri http://localhost:5000/api/auth/register -Body (@{name='Alice';email='a@a.com';password='secret'} | ConvertTo-Json) -ContentType 'application/json'
```

Login:
```
Invoke-RestMethod -Method Post -Uri http://localhost:5000/api/auth/login -Body (@{email='a@a.com';password='secret'} | ConvertTo-Json) -ContentType 'application/json'
```

Protected request example:
```
Invoke-RestMethod -Method Get -Uri http://localhost:5000/api/auth/me -Headers @{ Authorization = 'Bearer <token>' }
```

Notes

This is intentionally minimal. Next steps: integrate with the React frontend, add refresh tokens, password reset, email verification, and rate-limiting.
