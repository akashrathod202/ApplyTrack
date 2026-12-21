 
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Public Pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Dashboard Pages
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import ApplicationDetails from "./pages/ApplicationDetails";
import AddApplication from "./pages/AddApplication";
import Profile from "./pages/Profile";

// Layout and Route Protection
import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./routes/ProtectedRoute";

// Main Application
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Landing />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* Protected Dashboard Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          {/* Dashboard Home */}
          <Route index element={<Dashboard />} />

          {/* Applications */}
          <Route
            path="applications"
            element={<Applications />}
          />

          {/* Application Details */}
          <Route
            path="applications/:id"
            element={<ApplicationDetails />}
          />

          {/* Add Application */}
          <Route
            path="add"
            element={
              <AddApplication
                onSuccess={() => {
                  window.location.assign("/dashboard/applications");
                }}
              />
            }
          />

          {/* User Profile */}
          <Route
            path="profile"
            element={<Profile />}
          />
        </Route>

        {/* Unknown Routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
