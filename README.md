# ApplyTrack – Job Application Tracking Platform

ApplyTrack is a MERN stack application that helps job seekers keep track of their job applications in one place.

Users can create an account, add job opportunities, update application details and statuses, and monitor their job search progress through a dashboard.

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

ApplyTrack uses a client-server architecture.

1. **Frontend:** React handles the user interface, navigation, forms, and dashboard.
2. **Backend:** Node.js and Express provide REST API endpoints for authentication and application management.
3. **Database:** MongoDB stores user accounts and job application records.

### Request Flow

1. A user performs an action through the React frontend.
2. Axios sends an HTTP request to the Express backend.
3. Authentication middleware verifies protected requests.
4. Controllers process the request and interact with MongoDB through Mongoose.
5. The backend returns a response, and the frontend updates the interface.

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

Create a `.env` file inside the `Backend` directory. You can use `.env.example` as a reference.

Add the following configuration:

```env
MONGO_URI=mongodb://127.0.0.1:27017/applytrack
PORT=5000
```

### 3. Start the backend

From the `Backend` directory, run:

```bash
node server.js
```

The backend runs at:

`http://localhost:5000`

### 4. Install and start the frontend

Open another terminal in the project root:

```bash
cd Frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

### API Base URL

`http://localhost:5000/api`

## Testing and Validation

The following workflows were manually checked during development:

- User registration and successful navigation to the dashboard
- Adding a job application
- Updating an application's status
- Verifying that the updated status remains after refreshing the page

Other workflows to verify before submission:

- Login and logout
- Protected route access
- Searching and filtering applications
- Deleting an application
- User profile management
- Dashboard statistics and charts

### Frontend Build and Lint

Run these commands from the `Frontend` directory:

```bash
npm run build
npm run lint
```

The production build completed successfully. Lint completed with warnings but no errors.

Automated backend tests are not currently configured. Backend and database workflows have been checked manually.

## Screenshots

### Landing Page

![ApplyTrack Landing Page](Screenshots/landing.png)

### Dashboard

![ApplyTrack Dashboard](Screenshots/dashboard.png)

### Applications

![Applications List](Screenshots/applications.png)

### Application Details

![Application Details](Screenshots/application-details.png)

## Future Improvements

- Job recommendations based on skills and interests
- Automated reminders for application follow-ups
- Additional dashboard insights
- Automated backend testing

## Development Tools and AI Assistance

ChatGPT was used as a development assistant for understanding errors, troubleshooting frontend issues, reviewing project documentation, and planning application testing.

**Code0:** The Code0 VS Code extension has not yet been used. No Code0-assisted development tasks are claimed in this submission.
