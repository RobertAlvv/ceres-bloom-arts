import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { Shell } from "@/components/ceres/Shell";
import { BottomNav } from "@/components/ceres/BottomNav";

export const Route = createFileRoute("/_tabs")({
  component: TabsLayout,
});

function TabsLayout() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const isPathScreen = pathname.startsWith("/path");

  return (
    <Shell contentClassName={isPathScreen ? "overflow-x-clip" : undefined}>
      <div className="pb-32">
        <Outlet />
      </div>
      <BottomNav />
    </Shell>
  );
}