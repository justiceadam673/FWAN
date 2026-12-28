import { Navigate, useLocation } from "react-router-dom";
import PageLoader from "../GENERAL-UTILITY/PageLoader";
import { useAuth } from "../../context/HybridAuthContext";

const homeForRole = {
  farmer: "/farmersoverview",
  buyer: "/buyersoverview",
  admin: "/adminoverview",
};

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, role, loading } = useAuth();
  const location = useLocation();

  if (loading) return <PageLoader label='Signing you in. This can take up to a minute.' />;

  if (!user) {
    return <Navigate to='/role' state={{ from: location }} replace />;
  }

  if (allowedRole && role !== allowedRole) {
    return <Navigate to={homeForRole[role] || "/role"} replace />;
  }

  return children;
};

export default ProtectedRoute;
