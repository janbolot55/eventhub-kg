import { Navigate, Outlet } from "react-router-dom";
import { useMain } from "../provider/MainProvider";

const ProtectedRoute = ({ allowedRoles = [] }) => {
  const {
    user,
    profile,
    authLoading,
    profileLoading,
  } = useMain();

  // 1. Loading
  if (authLoading || (user && profileLoading)) {
    return <div>Загрузка...</div>;
  }

  // 2. Authentication
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. Profile validation
  if (!profile) {
    return <Navigate to="/" replace />;
  }

  // 4. Role validation
  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(profile.role)
  ) {
    return <Navigate to="/" replace />;
  }

  // 5. Access granted
  return <Outlet />;
};

export default ProtectedRoute;