// src/pages/Teacher/DashboardTeacher.jsx
import {
  TeacherProgressCard,
  PendingReviewsCard,
  AnnouncementsCard,
  CalendarCard,
  LiveScheduleCard,
} from "../../components/dashboard/teacher";

export default function DashboardTeacher() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <TeacherProgressCard />
        <PendingReviewsCard />
        <AnnouncementsCard />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
          <CalendarCard />
        </div>
        <LiveScheduleCard /> {/* ← ya no debe romper */}
      </div>
    </div>
  );
}
