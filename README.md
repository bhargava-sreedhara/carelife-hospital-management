
# CareLife - Hospital Management System

A full-stack MERN web portal for a multispeciality hospital. Patients can browse treatments and doctors and book appointments online. Administrators manage treatments, doctors and blogs through a secured dashboard.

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

## Project Structure

hms-hospital-management/
  client/    React frontend
  server/    Express API and MongoDB models
  .gitignore

## Getting Started

### Prerequisites
- Node.js and npm
- A MongoDB database (local or MongoDB Atlas)
- A Cloudinary account (for image uploads)

### 1. Clone the repository

git clone https://github.com/bhargava-sreedhara/carelife-hospital-management.git

cd hms-hospital-management

### 2. Set up the server

cd server
npm install

Create a `.env` file in the `server` folder. Use `.env.example` as a template:

PORT=9002

JWT_SECRET=JWT SECRET

MONGODB_URI=Mongo DB URI

CLOUDINARY_CLOUD_NAME=Cloudinary Cloud Name

CLOUDINARY_API_KEY=Cloudinary API Key

CLOUDINARY_API_SECRET=Cloudinary API Secret

Start the server:

npm start

( start set to be nodemon server.js )

### 3. Set up the client

cd ../client/hms
npm install

npm run dev

The client expects the API at the URL configured in the project, so make sure the server is running.

## Notes
- Create an Admin account at /admin-login, use the credentials to login to the Admin Dashboard.

## Author
**Bhargavarama Sreedhara**
Full Stack Developer (MERN, Laravel, Angular, MySQL)

## GitHub:
https://github.com/bhargava-sreedhara
