import "./App.css";
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AppHeader from "./components/AppHeader";
import ProtectedRoute from "./components/ProtectedRoute";
import Landing from "./pages/Landing";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import PassengerDashboard from "./pages/passenger/PassengerDashboard";
import MyBookings from "./pages/passenger/MyBookings";
import DriverDashboard from "./pages/driver/DriverDashboard";
import PublishRide from "./pages/driver/PublishRide";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminRides from "./pages/admin/AdminRides";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminFares from "./pages/admin/AdminFares";

function HomeRoute() {
  const { user, ready } = useAuth();
  if (!ready) return null;
  if (user) {
    if (user.role === "admin") return <Navigate to="/admin" replace />;
    if (user.role === "driver") return <Navigate to="/driver" replace />;
    if (user.role === "passenger") return <Navigate to="/passenger" replace />;
  }
  return <Landing />;
}

function Shell() {
  return (
    <>
      <AppHeader />
      <main className="min-h-[calc(100vh-4rem)]">
        <Routes>
          <Route path="/" element={<HomeRoute />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/passenger"
            element={
              <ProtectedRoute roles={["passenger"]}>
                <PassengerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/passenger/bookings"
            element={
              <ProtectedRoute roles={["passenger"]}>
                <MyBookings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/driver"
            element={
              <ProtectedRoute roles={["driver"]}>
                <DriverDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/driver/new"
            element={
              <ProtectedRoute roles={["driver"]}>
                <PublishRide />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={["admin"]}>
                <AdminUsers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/rides"
            element={
              <ProtectedRoute roles={["admin"]}>
                <AdminRides />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/bookings"
            element={
              <ProtectedRoute roles={["admin"]}>
                <AdminBookings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/fares"
            element={
              <ProtectedRoute roles={["admin"]}>
                <AdminFares />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

function App() {
  return (
    <div className="App">
      
      <BrowserRouter>
        <AuthProvider>
          <Shell />
          <Toaster position="top-right" richColors closeButton />
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
