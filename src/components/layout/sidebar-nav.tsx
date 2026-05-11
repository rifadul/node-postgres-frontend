import { LayoutDashboard, Settings, Users } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { NavLink } from "./nav-link";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: ROUTES.DASHBOARD, icon: <LayoutDashboard className="size-4" /> },
  { label: "Users", href: ROUTES.USERS, icon: <Users className="size-4" /> },
  { label: "Settings", href: ROUTES.SETTINGS_PROFILE, icon: <Settings className="size-4" /> },
];

export function SidebarNav() {
  return (
    <nav className="flex flex-col gap-1">
      {NAV_ITEMS.map((item) => (
        <NavLink key={item.href} href={item.href} icon={item.icon}>
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
