// src/utils/name.js

// Deriva un "nombre legible" a partir del correo si no hay name
export function deriveNameFromEmail(email = "") {
    const local = email.split("@")[0] || "";
    return local
      .split(/[._-]/g)
      .map((s) => (s ? s[0].toUpperCase() + s.slice(1) : ""))
      .join(" ")
      .trim();
  }
  
  /**
   * Obtiene la inicial del primer apellido.
   * Regla: si hay ≥2 palabras en "name", tomamos el penúltimo token como 1er apellido.
   * Si no hay, usamos la primera letra del local-part del email.
   */
  export function getFirstSurnameInitial(name = "", email = "") {
    const parts = (name || "").trim().split(/\s+/);
    if (parts.length >= 2) {
      const firstSurname = parts[parts.length - 2];
      return firstSurname?.charAt(0)?.toUpperCase() || "U";
    }
    const local = (email || "").split("@")[0] || "";
    return local?.charAt(0)?.toUpperCase() || "U";
  }
  