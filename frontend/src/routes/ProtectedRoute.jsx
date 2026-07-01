import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();

  // Utilisateur non connecté
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Rôle non autorisé
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  // Autorisé
  return <Outlet />;
};

export default ProtectedRoute;