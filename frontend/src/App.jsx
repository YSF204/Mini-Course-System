import { Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import Courses from "./pages/courses";
import Profile from "./pages/profile";
import AdminPanel from "./pages/AdminPanel";
import UserDashboard from "./pages/UserDashboard";
import Unauthorized from "./pages/Unauthorized";
import UploadContent from "./pages/UploadContent";
import MyEnrollments from "./pages/MyEnrollments";

import Login from "./components/logIn";
import Signup from "./components/signUp";
import Navbar from "./components/navBar";
import PrivateRoute from "./components/ProtectedRoute";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Authenticated USER or ADMIN or INSTRUCTOR */}
        <Route
          path="/profile"
          element={
            <PrivateRoute allowedRoles={["USER", "ADMIN", "INSTRUCTOR"]}>
              <Profile />
            </PrivateRoute>
          }
        />
        <Route
          path="/courses"
          element={
            <PrivateRoute allowedRoles={["USER", "ADMIN", "INSTRUCTOR"]}>
              <Courses />
            </PrivateRoute>
          }
        />

        {/* USER-only */}
        <Route
          path="/user-dashboard"
          element={
            <PrivateRoute allowedRoles={["USER"]}>
              <UserDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/my-enrollments"
          element={
            <PrivateRoute allowedRoles={["USER"]}>
              <MyEnrollments />
            </PrivateRoute>
          }
        />

        {/* ADMIN-only */}
        <Route
          path="/admin"
          element={
            <PrivateRoute allowedRoles={["ADMIN"]}>
              <AdminPanel />
            </PrivateRoute>
          }
        />

        {/* INSTRUCTOR-only */}
        <Route
          path="/upload-content"
          element={
            <PrivateRoute allowedRoles={["INSTRUCTOR"]}>
              <UploadContent />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
