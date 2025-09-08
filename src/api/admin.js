// src/api/admin.js
const LS = {
    users: "admin_users_v1",
    courses: "admin_courses_v1",
  };
  
  function uid() {
    return Math.random().toString(36).slice(2, 10);
  }
  
  function get(key) {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  }
  function set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
  
  export function seed() {
    if (!get(LS.users).length) {
      set(LS.users, [
        { id: uid(), name: "Ariana Muñoz", email: "ariana.munoz@icaj.edu.pe", role: "Admin", status: "active", createdAt: new Date().toISOString() },
        { id: uid(), name: "Gilmer Gonzales", email: "gilmer@icaj.edu.pe", role: "Docente", status: "active", createdAt: new Date().toISOString() },
        { id: uid(), name: "Sofía García", email: "sofia@icaj.edu.pe", role: "Docente", status: "active", createdAt: new Date().toISOString() },
        { id: uid(), name: "Luis Peralta", email: "lperalta@icaj.edu.pe", role: "Alumno", status: "active", createdAt: new Date().toISOString() },
      ]);
    }
    if (!get(LS.courses).length) {
      set(LS.courses, [
        { id: uid(), title: "Derecho Penal Avanzado", code: "PEN-301", startDate: "2025-08-01", endDate: "2025-11-30", status: "open", teacherId: null, enrolledCount: 35 },
        { id: uid(), title: "Litigación Oral", code: "LIT-210", startDate: "2025-09-05", endDate: "2025-12-10", status: "open", teacherId: null, enrolledCount: 28 },
        { id: uid(), title: "Derecho Procesal Civil", code: "CIV-205", startDate: "2025-09-15", endDate: "2025-12-15", status: "draft", teacherId: null, enrolledCount: 0 },
      ]);
    }
  }
  
  /* ---------------- USERS ---------------- */
  export async function listUsers({ q = "", page = 1, pageSize = 10, sortBy = "createdAt", sortDir = "desc" } = {}) {
    let data = get(LS.users);
    if (q) {
      const s = q.toLowerCase();
      data = data.filter(u => u.name.toLowerCase().includes(s) || u.email.toLowerCase().includes(s) || u.role.toLowerCase().includes(s));
    }
    data = data.sort((a, b) => {
      const A = a[sortBy], B = b[sortBy];
      if (sortDir === "asc") return String(A).localeCompare(String(B));
      return String(B).localeCompare(String(A));
    });
  
    const total = data.length;
    const start = (page - 1) * pageSize;
    const items = data.slice(start, start + pageSize);
    return { items, total };
  }
  
  export async function createUser(payload) {
    const users = get(LS.users);
    const u = { id: uid(), status: "active", createdAt: new Date().toISOString(), ...payload };
    users.push(u);
    set(LS.users, users);
    return u;
  }
  
  export async function updateUser(id, patch) {
    const users = get(LS.users);
    const i = users.findIndex(u => u.id === id);
    if (i === -1) throw new Error("User not found");
    users[i] = { ...users[i], ...patch };
    set(LS.users, users);
    return users[i];
  }
  
  export async function deleteUser(id) {
    const users = get(LS.users).filter(u => u.id !== id);
    set(LS.users, users);
  }
  
  /* ---------------- COURSES ---------------- */
  export async function listCourses({ q = "", page = 1, pageSize = 10 } = {}) {
    let data = get(LS.courses);
    if (q) {
      const s = q.toLowerCase();
      data = data.filter(c => c.title.toLowerCase().includes(s) || c.code.toLowerCase().includes(s));
    }
    const total = data.length;
    const start = (page - 1) * pageSize;
    const items = data.slice(start, start + pageSize);
    return { items, total };
  }
  
  export async function createCourse(payload) {
    const courses = get(LS.courses);
    const c = { id: uid(), enrolledCount: 0, status: "draft", teacherId: null, ...payload };
    courses.push(c);
    set(LS.courses, courses);
    return c;
  }
  
  export async function updateCourse(id, patch) {
    const courses = get(LS.courses);
    const i = courses.findIndex(c => c.id === id);
    if (i === -1) throw new Error("Course not found");
    courses[i] = { ...courses[i], ...patch };
    set(LS.courses, courses);
    return courses[i];
  }
  
  export async function deleteCourse(id) {
    const courses = get(LS.courses).filter(c => c.id !== id);
    set(LS.courses, courses);
  }
  
  export async function assignTeacher(courseId, teacherId) {
    return updateCourse(courseId, { teacherId });
  }
  
  /* Métricas para dashboard */
  export async function metrics() {
    const users = get(LS.users);
    const courses = get(LS.courses);
    const docentes = users.filter(u => u.role === "Docente").length;
    const alumnos = users.filter(u => u.role === "Alumno").length;
    const abiertos = courses.filter(c => c.status === "open").length;
    return {
      totalUsers: users.length,
      docentes,
      alumnos,
      totalCourses: courses.length,
      cursosAbiertos: abiertos,
    };
  }
  