import { Link, useLocation } from "@tanstack/react-router";
import { Home, GraduationCap, CalendarHeart, CreditCard, User, Route } from "lucide-react";

const items = [
  // { to: "/home", label: "Inicio", icon: Home },
  // { to: "/clases", label: "Clases", icon: GraduationCap }, 
  { to: "/path", label: "Ruta", icon: Route },
  { to: "/eventos", label: "Eventos", icon: CalendarHeart },
  { to: "/perfil", label: "Perfil", icon: User },
] as const;

export function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav className="fixed bottom-0 left-1/2 z-50 w-full max-w-[440px] -translate-x-1/2 border-t border-gold/15 bg-ivory/85 px-3 pb-6 pt-3 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        {items.map(({ to, label, icon: Icon }) => {
          const active =
            pathname === to || (to !== "/path" && pathname.startsWith(to));
          return (
            <Link
              key={to}
              to={to}
              className="flex flex-1 flex-col items-center gap-1.5 py-1"
            >
              <Icon
                strokeWidth={1.5}
                className={`size-5 transition-colors ${
                  active ? "text-olive" : "text-charcoal/35"
                }`}
              />
              <span
                className={`text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? "font-semibold text-olive"
                    : "font-medium text-charcoal/40"
                }`}
              >
                {label}
              </span>
              <span
                className={`h-[3px] w-1 rounded-full transition-all ${
                  active ? "bg-gold" : "bg-transparent"
                }`}
              />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}