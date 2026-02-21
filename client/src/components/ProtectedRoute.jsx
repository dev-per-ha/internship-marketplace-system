import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const logged = localStorage.getItem("logged");
  return logged ? children : <Navigate to="/login" />;
}
