# User Management API

A beginner-friendly REST API built with Node.js, Express, MongoDB, Mongoose, bcryptjs and JWT.

## 1. Requirements

Install:
- Node.js 18 or newer
- MongoDB Atlas account (or a local MongoDB server)
- Postman for testing

## 2. Install and run (Windows Command Prompt)

Open Command Prompt inside this project folder:

```cmd
npm install
```

Create a file named `.env` in the project root. Copy the values from `.env.example` and fill in your own MongoDB connection string and JWT secret.

Then run:

```cmd
npm run dev
```

You should see `MongoDB connected successfully` and `Server running on port 5000`.

Open `http://localhost:5000` to check the API.

## 3. Environment variables

- `PORT`: server port. Hosting platforms usually provide this automatically.
- `MONGO_URI`: MongoDB Atlas connection string.
- `JWT_SECRET`: a long, private random string. Never share or upload it.
- `JWT_EXPIRES_IN`: token lifetime, for example `7d`.

Do not upload `.env` to GitHub. It is included in `.gitignore`.

## 4. API endpoints

Base URL: `http://localhost:5000/api/users`

| Method | Endpoint | Purpose | Login required |
|---|---|---|---|
| POST | `/register` | Create an account | No |
| POST | `/login` | Login and receive JWT | No |
| GET | `/` | Get all users | Yes |
| GET | `/:id` | Get one user | Yes |
| PUT | `/:id` | Update name/email | Yes |
| DELETE | `/:id` | Delete user | Yes |

### Register

`POST /api/users/register`

Body (choose Body > raw > JSON in Postman):

```json
{
  "name": "Alex",
  "email": "alex@example.com",
  "password": "secret123"
}
```

### Login

`POST /api/users/login`

```json
{
  "email": "alex@example.com",
  "password": "secret123"
}
```

Copy the `token` from the response.

### Use protected routes

In Postman, open the Authorization tab, choose **Bearer Token**, and paste the token. Or add this header manually:

`Authorization: Bearer YOUR_TOKEN`

Now test `GET /api/users`.

### Get one user

`GET /api/users/USER_ID`

Use the `id` returned when you registered.

### Update user

`PUT /api/users/USER_ID`

```json
{
  "name": "Alex Smith",
  "email": "alex.smith@example.com"
}
```

### Delete user

`DELETE /api/users/USER_ID`

## 5. Example response

Successful registration returns HTTP `201 Created`:

```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": "YOUR_USER_ID",
    "name": "Alex",
    "email": "alex@example.com",
    "createdAt": "DATE"
  }
}
```

The password is never included in API responses. It is hashed before it is saved.

## 6. Folder structure

```text
user-management-api/
├── config/
│   └── db.js
├── controllers/
│   └── userController.js
├── middleware/
│   ├── authMiddleware.js
│   ├── errorMiddleware.js
│   └── validate.js
├── models/
│   └── User.js
├── routes/
│   └── userRoutes.js
├── .env
├── .env.example
├── .gitignore
├── app.js
├── package.json
├── README.md
└── server.js
```

- **Model:** describes the user data stored in MongoDB.
- **Routes:** connects URL paths to controller functions.
- **Controller:** contains the actual register, login and CRUD logic.
- **Middleware:** runs between the request and controller (validation, authentication and error handling).
- **Config:** connects the application to MongoDB.

## 7. Deploy to Render

### Prepare MongoDB Atlas
1. Create a free MongoDB Atlas cluster.
2. Create a database user and password.
3. In Network Access, allow access from your hosting provider (for a simple learning deployment, `0.0.0.0/0` allows connections from anywhere; use stronger network restrictions where possible).
4. Copy the cluster connection string and replace the username, password and database name.

### Push project to GitHub
1. Create a new GitHub repository.
2. Do not upload `.env` or `node_modules`.
3. Upload the project files.

### Create Render web service
1. Sign in to Render and create a **New Web Service**.
2. Connect your GitHub repository.
3. Set **Build Command** to `npm install`.
4. Set **Start Command** to `npm start`.
5. Add environment variables in Render:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = a long random secret
   - `JWT_EXPIRES_IN` = `7d`
6. Deploy. Render sets `PORT` automatically.

Your API will be available at the Render URL, for example:
`https://your-service-name.onrender.com`

Test the root URL first, then use that URL instead of localhost in Postman.

## 8. Important learning notes

- `bcrypt.hash(password, 10)` hashes a password before storing it.
- `bcrypt.compare()` checks a login password against the saved hash.
- `jwt.sign()` creates a token after successful login.
- `jwt.verify()` checks the token before protected routes run.
- `protect` middleware sets `req.userId` and calls `next()` when the token is valid.
- `express-validator` checks incoming data.
- `select: false` keeps the password out of normal Mongoose queries.
- `next(error)` sends an error to the centralized error middleware.

## 9. Security note

This is a learning project suitable for a basic deployment. Before using it for real users, add rate limiting, stronger password rules, HTTPS, ownership/role checks, email verification, password reset, and production logging. The current CRUD routes require login, but any logged-in user can manage users; add authorization checks before using it as a real multi-user service.
