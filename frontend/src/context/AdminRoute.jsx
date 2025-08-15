import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./AuthContext";

export const AdminRoute = ({ children }) => {
  const { user } = useContext(AuthContext);

  // Check if logged in AND role is admin
  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
};
