import { Navigate, Outlet } from "react-router-dom";

const ProtectedAdminRoute = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || !user.id || user.role !== "admin") {
    return <Navigate to="/forbidden" replace />;
  }

  return <Outlet />;
};

export default ProtectedAdminRoute;
