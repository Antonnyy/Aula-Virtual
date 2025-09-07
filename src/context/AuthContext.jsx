// src/context/AuthContext.jsx
import { createContext, useContext, useMemo, useState, useEffect } from "react";
import { deriveNameFromEmail, getFirstSurnameInitial } from "../utils/name";

const LS_KEY = "icaj_user_v1";
const AuthContext = createContext(null);

// Valores válidos de rol en el frontend (mantener estos literales)
const ROLES = {
  ALUMNO: "Alumno",
  DOCENTE: "Docente",
  ADMIN: "Admin",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Cargar desde localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch (_) {}
  }, []);

  // Guardar en localStorage
  useEffect(() => {
    try {
      if (user) localStorage.setItem(LS_KEY, JSON.stringify(user));
      else localStorage.removeItem(LS_KEY);
    } catch (_) {}
  }, [user]);

  /**
   * signup: simula registro (cuando conectes backend, reemplaza por fetch).
   * Asegura: name, role, lastNameInitial.
   */
  const signup = async ({ name, email, id, role, avatar, lastNameInitial }) => {
    const safeName = (name || "").trim() || deriveNameFromEmail(email);
    const safeRole =
      role === ROLES.DOCENTE || role === ROLES.ADMIN ? role : ROLES.ALUMNO;

    const u = {
      email,
      name: safeName,
      id: (id || "").trim(),
      role: safeRole,
      lastNameInitial:
        lastNameInitial || getFirstSurnameInitial(safeName, email),
      avatar:
        avatar ||
        `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
          safeName
        )}`,
    };
    setUser(u);
    return u;
  };

  /**
   * login: simula login. En backend real devolverá { user } con role.
   * Aquí inferimos rol por email solo mientras no haya backend:
   *  - contiene "admin" -> Admin
   *  - contiene "docente" | "teacher" | "prof" -> Docente
   *  - resto -> Alumno
   */
  const login = async ({ email, password }) => {
    const low = (email || "").toLowerCase();
    const inferredRole = low.includes("admin")
      ? ROLES.ADMIN
      : low.includes("docente") || low.includes("teacher") || low.includes("prof")
      ? ROLES.DOCENTE
      : ROLES.ALUMNO;

    const safeName = deriveNameFromEmail(email);
    const u = {
      email,
      id: "2024-00001",
      role: inferredRole,
      name: safeName,
      lastNameInitial: getFirstSurnameInitial("", email),
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
        safeName
      )}`,
    };
    setUser(u);
    return u;
  };

  const logout = async () => setUser(null);

  const updateProfile = (patch) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const value = useMemo(() => {
    const enriched = user
      ? { ...user, name: user.name || deriveNameFromEmail(user.email) }
      : null;
    return {
      user: enriched,
      setUser, // expuesto por si necesitas setear manual en algún mock
      signup,
      login,
      logout,
      updateProfile,
      ROLES,
    };
  }, [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  return ctx;
}
