import {
  ProgressCard,
  NotesCard,
  AccountStatus,
  LiveClassesCard,
  QuickAccessCard,
  PerformanceChart,
} from "../../components/dashboard";

export default function DashboardHome() {
  return (
    <div className="p-4 md:p-6 space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ProgressCard />
        <NotesCard />
        <AccountStatus />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
          <LiveClassesCard />
        </div>
        <QuickAccessCard />
      </div>

      <PerformanceChart />
    </div>
  );
}
