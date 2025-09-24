import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // ✅ Token check karo: Redux ya localStorage
  const token = useSelector((state) => state.auth.token) || localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />; // login par redirect
  }

  return children;
};

export default ProtectedRoute;
