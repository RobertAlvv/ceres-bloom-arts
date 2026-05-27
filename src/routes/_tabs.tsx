import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Shell } from "@/components/ceres/Shell";
import { BottomNav } from "@/components/ceres/BottomNav";

export const Route = createFileRoute("/_tabs")({
  component: TabsLayout,
});

function TabsLayout() {
  return (
    <Shell>
      <div className="pb-32">
        <Outlet />
      </div>
      <BottomNav />
    </Shell>
  );
}
