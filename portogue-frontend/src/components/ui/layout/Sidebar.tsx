import { Link, useLocation } from "react-router-dom";
import { GalleryThumbnails, LayoutDashboard, MessageSquareText, Settings, UserPen } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const items = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Projects", url: "/projects-admin", icon: GalleryThumbnails },
  { title: "Messages", url: "/messages", icon: MessageSquareText },
  { title: "Profile", url: "/profile", icon: UserPen },
  { title: "Settings", url: "/profile", icon: Settings },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <Sidebar className="border-slate-200 bg-white">
      <SidebarHeader className="border-b border-slate-200 p-5">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-950 text-sm font-black text-white shadow-lg shadow-slate-900/20">
            P
          </div>
          <div>
            <h2 className="text-base font-black tracking-tight text-slate-950">Portogue</h2>
            <p className="text-xs text-slate-500">Admin workspace</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-slate-500">Menu Utama</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild className={isActive ? "bg-slate-950 text-white hover:bg-slate-900 hover:text-white" : "text-slate-700 hover:bg-slate-100"}>
                      <Link to={item.url}>
                        <item.icon className="mr-2 h-5 w-5" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-slate-200 p-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Status</p>
          <p className="mt-1 text-sm font-bold text-slate-900">Content editable</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">Project dan profil sudah terhubung ke API MySQL.</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
