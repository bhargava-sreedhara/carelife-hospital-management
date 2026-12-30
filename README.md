
# CareLife - Hospital Management System

A full-stack MERN web portal for a multispeciality hospital. Patients can browse treatments and doctors and book appointments online. Administrators manage treatments, doctors and blogs through a secured dashboard.

**Live URL:** https://carelife-hospital-management-gold.vercel.app/

**Admin login:** https://carelife-hospital-management-gold.vercel.app/admin-login

> **The backend runs on a free Render instance, which sleeps when idle. The first request after a quiet period can take 50 seconds or more, so please allow it time to wake up.**

## Features

### Public site
- Home, About Us and Contact Us pages, including a contact form with address, phone and email details
- Treatments view: specialities shown as clickable cards
- Treatment detail view: description of the treatment and the list of doctors for that speciality
- Doctor cards showing name, qualification, years of experience and a **Book Appointment** button
- Book Appointment form (also available from the main menu). Treatment and doctor are pre-filled when you arrive from a doctor card. The form also takes patient name, email, phone, subject and message
- Blogs listing

### Admin dashboard
- Secure admin login with JWT authentication
- Add, edit and delete treatments, doctors and blogs
- Image upload for content using Multer and Cloudinary
- Left-side vertical menu and logout
- Login state managed with Context API and session storage

### Validation and error handling
- Server-side validation using Mongoose schema rules (for example `required`)
- Express APIs catch validation errors and return the appropriate HTTP status codes and messages
- The React frontend reads the API response status and shows the messages with React Toastify
- For updates, `matchedCount` and `modifiedCount` from the update result decide whether the API reports success, record not found, or no change

## Tech Stack

**Frontend**
- React, React Router
- Axios
- Bootstrap
- DataTables (with jQuery)
- React Window
- React Toastify
- Context API for authentication state

**Backend**
- Node.js, Express.js
- MongoDB with Mongoose
- JSON Web Tokens (jsonwebtoken) and bcrypt for authentication and password hashing
- Multer and Cloudinary (multer-storage-cloudinary) for image uploads
- CORS, dotenv, nodemon

**Deployment**
- Frontend on Vercel (root directory: `client`)
- Backend on Render (root directory: `server`)
- Database on MongoDB Atlas

## Screenshots

### Home
<img src="screenshots/carelife-home.png" alt="CareLife Home" width="650" />

### Treatments View
<img src="screenshots/carelife-treatments-view.png" alt="Treatments View" width="650" />

### Book Appointment View
<img src="screenshots/carelife-book-appointment-view.png" alt="Book Appointment View" width="650" />

### Admin Login
<img src="screenshots/carelife-admin-login.png" alt="CareLife Admin Login" width="650" />

### Admin Add Treatment View
<img src="screenshots/carelife-add-treatment.png" alt="Admin Add Treatment View" width="650" />

## Project Structure

```
carelife-hospital-management/
  client/    React frontend
  server/    Express API and MongoDB models
  .gitignore
```

## Getting Started

### Prerequisites
- Node.js and npm
- A MongoDB database (local or MongoDB Atlas)
- A Cloudinary account (for image uploads)

### 1. Clone the repository

```bash
git clone https://github.com/bhargava-sreedhara/carelife-hospital-management.git
cd carelife-hospital-management
```

### 2. Set up the server

```bash
cd server
npm install
```

Create a `.env` file in the `server` folder:

```env
PORT=9002

JWT_SECRET=JWT SECRET

MONGODB_URI=Mongo DB URI

CLOUDINARY_CLOUD_NAME=Cloudinary Cloud Name

CLOUDINARY_API_KEY=Cloudinary API Key

CLOUDINARY_API_SECRET=Cloudinary API Secret
```

Start the server (the `start` script runs `nodemon server.js`):

```bash
npm start
```

### 3. Set up the client

```bash
cd ../client/hms
npm install
npm run dev
```

The client expects the API at the URL configured in the project (`VITE_BASE_API_URL`), so make sure the server is running.

## Deployment Notes

- **Vercel:** set the Root Directory to `client` and add `VITE_BASE_API_URL` pointing to the Render URL. Redeploy after changing it, because Vite reads these values at build time.
- **Render:** set the Root Directory to `server`, use `npm install` as the build command and `node server.js` as the start command, and add the server environment variables.
- **MongoDB Atlas:** allow the Render service through the Network Access list.

## Notes

- Create an Admin account at `https://carelife-hospital-management-gold.vercel.app/admin-login`, then use those credentials to log in to the Admin Dashboard.
- Never commit `.env` files or real credentials.

## Author

**Bhargavarama Sreedhara**

Full Stack Developer (MERN, Laravel, Angular, MySQL)

GitHub: https://github.com/bhargava-sreedhara
