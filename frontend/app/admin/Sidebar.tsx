"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Users, 
  Newspaper, 
  FileText, 
  Briefcase, 
  Calendar, 
  Image as ImageIcon, 
  Settings, 
  LayoutDashboard,
  LogOut,
  FolderKanban
} from "lucide-react";
import { logoutAction } from "./actions";

const navItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "News", href: "/admin/news", icon: Newspaper },
  { name: "Teams", href: "/admin/teams", icon: Users },
  { name: "Members", href: "/admin/team_members", icon: Users },
  { name: "Publications", href: "/admin/publications", icon: FileText },
  { name: "Projects", href: "/admin/projects", icon: FolderKanban },
  { name: "Events", href: "/admin/events", icon: Calendar },
  { name: "Content Pages", href: "/admin/content_pages", icon: FileText },
  { name: "Galleries", href: "/admin/galleries", icon: ImageIcon },
  { name: "Settings & Hero", href: "/admin/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  // Don't show sidebar on login page
  if (pathname === "/admin/login") return null;

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen flex flex-col hidden md:flex">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-white tracking-tight">Admin Panel</h2>
      </div>
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/admin" && pathname?.startsWith(item.href));
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                isActive 
                  ? "bg-gray-800 text-white" 
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-800">
        <form action={logoutAction}>
          <button
            type="submit"
            className="flex items-center w-full px-4 py-2 text-sm font-medium text-gray-300 rounded-md hover:bg-gray-800 hover:text-white"
          >
            <LogOut className="mr-3 h-5 w-5" />
            Logout
          </button>
        </form>
      </div>
    </div>
  );
}
