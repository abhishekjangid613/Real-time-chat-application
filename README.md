# FullStack Chat App

A MERN-style real-time chat application with authentication, image uploads, presence, and Socket.IO messaging.

## Stack

- React, Vite, Zustand, DaisyUI
- Express, MongoDB, Mongoose
- Socket.IO
- Cloudinary

## Local development

1. Install dependencies:
   ```powershell
   npm run install:all
   ```
2. Copy `backend/.env.example` to `backend/.env` and configure MongoDB, JWT, and Cloudinary values.
3. Optionally copy `frontend/.env.example` to `frontend/.env`.
4. Start the backend:
   ```powershell
   npm run dev --prefix backend
   ```
5. Start the frontend:
   ```powershell
   npm run dev --prefix frontend
   ```
6. Open `http://localhost:5173`.

## Production

Build the frontend and start the backend:

```powershell
npm run build
$env:NODE_ENV="production"
npm start --prefix backend
```

Set `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, `CLOUDINARY_*`, and `CLIENT_URL` in the deployment environment.
