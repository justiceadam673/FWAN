import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/HybridAuthContext";

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, role, loading } = useAuth();
  const location = useLocation();

  if (loading) return null;

  if (!user) {
    return <Navigate to='/role' state={{ from: location }} replace />;
  }

  if (allowedRole && role !== allowedRole) {
    return <Navigate to={role === "farmer" ? "/farmersoverview" : "/buyersoverview"} replace />;
  }

  return children;
};

export default ProtectedRoute;
