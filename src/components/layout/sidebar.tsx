import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants/routes";
import { Separator } from "@/components/ui/separator";
import { SidebarNav } from "./sidebar-nav";

export function Sidebar() {
  return (
    <aside className="hidden border-r bg-background lg:flex lg:flex-col lg:w-[260px]">
      <div className="flex h-14 items-center border-b px-6">
        <Link href={ROUTES.DASHBOARD} className="flex items-center gap-2 font-semibold">
          <span className="inline-block size-2 rounded-full bg-primary" />
          <span className="truncate">{siteConfig.name}</span>
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <SidebarNav />
      </div>
      <Separator />
      <div className="px-6 py-3 text-xs text-muted-foreground">v0.1</div>
    </aside>
  );
}
