import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, roles }) {
  const { user, ready } = useAuth();
  const location = useLocation();

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-sm text-muted-foreground" data-testid="loading-indicator">
          Loading Car Pooling…
        </div>
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (
    roles?.length &&
    !roles.some((role) => role.toLowerCase() === user.role?.toLowerCase())
  ) {
    return <Navigate to="/" replace />;
  }
  return children;
}
