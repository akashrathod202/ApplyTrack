 # ApplyTrack – Job Application Tracking Platform

ApplyTrack is a MERN stack application that helps job seekers manage their job applications in one place.

Users can create an account, add job opportunities, update application details and statuses, and track their job search progress through a dashboard.

## Features

- User registration and login
- JWT-based authentication
- User-specific job application management
- Add, view, edit, and delete job applications
- Search and filter applications
- Dashboard with application statistics
- Monthly application trends and status distribution charts
- User profile management
- Protected application routes

## Technology Stack

**Frontend**
- React.js
- Vite
- React Router
- Axios
- Tailwind CSS
- Recharts

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Authentication**
- JSON Web Tokens (JWT)
- bcryptjs for password hashing

## Project Architecture

ApplyTrack follows a client-server architecture with three main parts:

1. **Frontend:** React handles the user interface, navigation, forms, and dashboard.
2. **Backend:** Node.js and Express provide APIs for authentication and job application management.
3. **Database:** MongoDB stores user accounts and job application records.

### Request Flow

1. The user interacts with the React frontend.
2. Axios sends requests to the Express backend.
3. Authentication middleware checks protected requests.
4. Controllers process requests and communicate with MongoDB through Mongoose.
5. The backend sends responses to the frontend.

## Project Structure

```text
ApplyTrack/
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── Frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── layouts/
│       ├── pages/
│       ├── routes/
│       └── services/
├── Screenshots/
├── postman/
├── README.md
├── package.json
└── project-structure.txt
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB installed and running
- Git

### 1. Clone the repository

```bash
git clone https://github.com/akashrathod202/ApplyTrack.git
cd ApplyTrack
```

### 2. Install backend dependencies

```bash
cd Backend
npm install
```

Create a `.env` file inside the `Backend` directory using `.env.example` as a reference.

Add:

```env
MONGO_URI=mongodb://127.0.0.1:27017/applytrack
PORT=5000
```

### 3. Start the backend

From the Backend directory:

```bash
node server.js
```

Backend URL: `http://localhost:5000`

### 4. Install and start the frontend

Open another terminal in the project root:

```bash
cd Frontend
npm install
npm run dev
```

Open the local URL displayed by Vite.

### API Base URL

`http://localhost:5000/api`

## Testing and Validation

The following workflows were manually tested:

- User registration and navigation to the dashboard
- Adding a job application
- Updating an application's status
- Checking that the updated status remains after refreshing the page

### Frontend Build and Lint

Run from the Frontend directory:

```bash
npm run build
npm run lint
```

The production build completed successfully. ESLint reported warnings but no errors.

Automated backend tests are not currently configured.

## Screenshots

### Landing Page

![Landing Page](Screenshots/landing.png)

### Registration Page

![Registration Page](Screenshots/registration.png)

### Dashboard

![Dashboard](Screenshots/dashboard.png)

### Applications

![Applications](Screenshots/applications.png)

### Application Details

![Application Details](Screenshots/application-details.png)

## Future Improvements

- Job recommendations based on skills and interests
- Application follow-up reminders
- Additional dashboard insights
- Automated backend testing

## Development Tools and AI Assistance

ChatGPT was used during development to understand errors, troubleshoot frontend issues, review project documentation, and plan application testing.

**Code0:** The Code0 VS Code extension has not yet been used. No Code0-assisted development activities are claimed.