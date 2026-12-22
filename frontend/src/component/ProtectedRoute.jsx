import { Navigate } from "react-router-dom";
import { getToken, getUser } from "../config";

// wrap a page with this to make it private
// the backend also checks the token, this only hides the page
const ProtectedRoute = ({ children, adminOnly }) => {
  const user = getUser();

  if (!getToken() || !user) {
    return <Navigate to="/login" />;
  }
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/" />;
  }
  return children;
};

export default ProtectedRoute;
