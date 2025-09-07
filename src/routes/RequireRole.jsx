// src/routes/RequireRole.jsx
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RequireRole({ role, children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  // Si se especifica role y no coincide, redirige al panel de su rol real
  if (role && user.role !== role) {
    const fallback =
      user.role === "Admin" ? "/admin" :
      user.role === "Docente" ? "/docente" :
      "/aula";
    return <Navigate to={fallback} replace />;
  }

  return children;
}
