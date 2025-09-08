// src/App.jsx
import { Routes, Route, useLocation } from "react-router-dom";

/* ---------- Layout global ---------- */
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";

/* ---------- Públicas ---------- */
import Home from "./pages/Home/Home.jsx";
import Catalog from "./pages/Catalog/Catalog.jsx";
import CourseDetail from "./pages/Course/CourseDetail.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Login from "./pages/Auth/Login.jsx";
import Register from "./pages/Auth/Register.jsx";

/* ---------- Guards ---------- */
import RequireAuth from "./routes/RequireAuth.jsx";
import RequireRole from "./routes/RequireRole.jsx";

/* ---------- Aula Virtual (Alumno) ---------- */
import DashboardLayout from "./layouts/DashboardLayout.jsx";
import DashboardHome from "./pages/Dashboard/DashboardHome.jsx";
import MisCursos from "./pages/Dashboard/MisCursos.jsx";
import ClasesEnVivo from "./pages/Dashboard/ClasesEnVivo.jsx";
import Materiales from "./pages/Dashboard/Materiales.jsx";
import Notas from "./pages/Dashboard/Notas.jsx";
import Pagos from "./pages/Dashboard/Pagos.jsx";
import Perfil from "./pages/Dashboard/Perfil.jsx";

/* ---------- Panel Docente ---------- */
import TeacherLayout from "./layouts/TeacherLayout.jsx";
import DashboardTeacher from "./pages/Teacher/DashboardTeacher.jsx";
import CoursesTeacher from "./pages/Teacher/CoursesTeacher.jsx";
import ReviewsTeacher from "./pages/Teacher/ReviewsTeacher.jsx";
import MaterialsTeacher from "./pages/Teacher/MaterialsTeacher.jsx";
import LiveClassesTeacher from "./pages/Teacher/LiveClassesTeacher.jsx";
import ProfileTeacher from "./pages/Teacher/ProfileTeacher.jsx";

/* Rutas hijas de cursos del docente */
import ParticipantsTeacher from "./pages/Teacher/cursos/ParticipantsTeacher.jsx";
import AttendanceTeacher from "./pages/Teacher/cursos/AttendanceTeacher.jsx";
import GradesTeacher from "./pages/Teacher/cursos/GradesTeacher.jsx";
import ProgressReportsTeacher from "./pages/Teacher/cursos/ProgressReportsTeacher.jsx";

/* ---------- Panel Admin ---------- */
import AdminLayout from "./layouts/AdminLayout.jsx";
import AdminDashboard from "./pages/Admin/AdminDashboard.jsx";
import AdminUsers from "./pages/Admin/AdminUsers.jsx";
import AdminCourses from "./pages/Admin/AdminCourses.jsx";
import AdminAssignments from "./pages/Admin/AdminAssignments.jsx";

/* ---------- Aux ---------- */
function NotFound() {
  return <h1 className="p-8 text-center text-xl">404 - Página no encontrada</h1>;
}

/* ---------- Error Boundary simple ---------- */
function ErrorBoundary({ children }) {
  return <>{children}</>;
}

export default function App() {
  const { pathname } = useLocation();
  // Ocultar Navbar/Footer en paneles internos
  const isInternal =
    pathname.startsWith("/aula") ||
    pathname.startsWith("/docente") ||
    pathname.startsWith("/admin");

  return (
    <>
      {!isInternal && <Navbar />}

      {/* En paneles internos NO aplicar container/padding aquí */}
      <main className={isInternal ? "" : "container-max py-8"}>
        <ErrorBoundary>
          <Routes>
            {/* -------- Públicas -------- */}
            <Route path="/" element={<Home />} />
            <Route path="/cursos" element={<Catalog />} />
            <Route path="/cursos/:courseId" element={<CourseDetail />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/register" element={<Register />} />

            {/* -------- Aula Virtual (Alumno) -------- */}
            <Route
              path="/aula"
              element={
                <RequireAuth>
                  <DashboardLayout />
                </RequireAuth>
              }
            >
              <Route index element={<DashboardHome />} />
              <Route path="cursos" element={<MisCursos />} />
              <Route path="clases" element={<ClasesEnVivo />} />
              <Route path="materiales" element={<Materiales />} />
              <Route path="notas" element={<Notas />} />
              <Route path="pagos" element={<Pagos />} />
              <Route path="perfil" element={<Perfil />} />
            </Route>

            {/* -------- Panel Docente -------- */}
            <Route
              path="/docente"
              element={
                <RequireAuth>
                  <RequireRole role="Docente">
                    <TeacherLayout />
                  </RequireRole>
                </RequireAuth>
              }
            >
              <Route index element={<DashboardTeacher />} />
              <Route path="cursos" element={<CoursesTeacher />} />
              <Route path="cursos/:courseId/participantes" element={<ParticipantsTeacher />} />
              <Route path="cursos/:courseId/asistencia" element={<AttendanceTeacher />} />
              <Route path="cursos/:courseId/notas" element={<GradesTeacher />} />
              <Route path="cursos/:courseId/reportes" element={<ProgressReportsTeacher />} />
              <Route path="evaluaciones" element={<ReviewsTeacher />} />
              <Route path="materiales" element={<MaterialsTeacher />} />
              <Route path="clases" element={<LiveClassesTeacher />} />
              <Route path="perfil" element={<ProfileTeacher />} />
            </Route>

            {/* -------- Panel Admin -------- */}
            <Route
              path="/admin"
              element={
                <RequireAuth>
                  <RequireRole role="Admin">
                    <AdminLayout />
                  </RequireRole>
                </RequireAuth>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="usuarios" element={<AdminUsers />} />
              <Route path="cursos" element={<AdminCourses />} />
              <Route path="asignaciones" element={<AdminAssignments />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </main>

      {!isInternal && <Footer />}
    </>
  );
}
