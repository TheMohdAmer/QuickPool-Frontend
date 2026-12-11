import "./App.css";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { toast, Toaster } from "sonner";
import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "./lib/api";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AppHeader from "./components/AppHeader";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import SearchRides from "./pages/rides/SearchRides";
import MyBookings from "./pages/rides/MyBookings";
import CompletedTrips from "./pages/rides/CompletedTrips";
import MyRides from "./pages/rides/MyRides";
import PublishRide from "./pages/rides/PublishRide";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminRides from "./pages/admin/AdminRides";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminFares from "./pages/admin/AdminFares";
import UserHome from "./pages/user/UserHome";
import Profile from "./pages/user/Profile";
import ServicesHome from "./pages/ServicesHome";
import ServiceComingSoon from "./pages/ServiceComingSoon";
import { Compass, House, Package } from "lucide-react";

function HomeRoute() {
  const { user, ready } = useAuth();
  if (!ready) return null;
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: { pathname: "/" } }}
      />
    );
  }
  if (user.role?.toLowerCase() === "admin") return <Navigate to="/admin" replace />;
  return <ServicesHome />;
}

function BookingNotifications() {
  const { user } = useAuth();
  const seenBookings = useRef(new Map());
  const previousUserId = useRef(null);
  const userId = user?.userId ?? user?.id;
  const isRegularUser = user && user.role?.toLowerCase() !== "admin";

  const { data } = useQuery({
    queryKey: ["my-bookings", userId],
    queryFn: async () => (await api.get("/bookings/me")).data,
    enabled: Boolean(isRegularUser),
    refetchInterval: 10000,
  });

  useEffect(() => {
    if (!Array.isArray(data) || userId == null) return;

    if (String(previousUserId.current) !== String(userId)) {
      previousUserId.current = userId;
      seenBookings.current = new Map(
        data.map((booking) => [booking.id, String(booking.status).toUpperCase()])
      );
      return;
    }

    const updatedStatuses = new Map();
    data.forEach((booking) => {
      const status = String(booking.status).toUpperCase();
      const previousStatus = seenBookings.current.get(booking.id);
      if (previousStatus === "PENDING" && status === "CONFIRMED") {
        toast.success("Your ride booking has been confirmed.");
      }
      updatedStatuses.set(booking.id, status);
    });
    seenBookings.current = updatedStatuses;
  }, [data, userId]);

  return null;
}

const userRoles = ["user", "driver", "passenger"];

function Shell() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <AppHeader />
      <BookingNotifications />
      <main className="min-h-[calc(100vh-4rem)]">
        <Routes>
          <Route path="/" element={<HomeRoute />} />
          <Route
            path="/quickpoolride"
            element={
              <ProtectedRoute roles={userRoles}>
                <UserHome />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tours-travels"
            element={
              <ProtectedRoute roles={userRoles}>
                <ServiceComingSoon
                  name="Tours n Travels"
                  description="Plan your next getaway with easier access to tours, travel options, and memorable experiences."
                  icon={Compass}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/farmhouse-bookings"
            element={
              <ProtectedRoute roles={userRoles}>
                <ServiceComingSoon
                  name="FarmHouse Bookings"
                  description="Discover relaxing farmhouse stays and spacious venues for your next celebration."
                  icon={House}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/courier-parcel"
            element={
              <ProtectedRoute roles={userRoles}>
                <ServiceComingSoon
                  name="Courier & Parcel"
                  description="Send parcels with a simple, dependable delivery experience from pickup to doorstep."
                  icon={Package}
                />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/user"
            element={
              <ProtectedRoute roles={userRoles}>
                <UserHome />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/rides/search"
            element={
              <ProtectedRoute roles={userRoles}>
                <SearchRides />
              </ProtectedRoute>
            }
          />
          <Route
            path="/rides/bookings"
            element={
              <ProtectedRoute roles={userRoles}>
                <MyBookings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/rides/completed"
            element={
              <ProtectedRoute roles={userRoles}>
                <CompletedTrips />
              </ProtectedRoute>
            }
          />

          <Route
            path="/rides"
            element={
              <ProtectedRoute roles={userRoles}>
                <MyRides />
              </ProtectedRoute>
            }
          />
          <Route
            path="/rides/new"
            element={
              <ProtectedRoute roles={userRoles}>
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
