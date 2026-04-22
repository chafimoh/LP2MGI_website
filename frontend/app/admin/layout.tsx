import { Sidebar } from "./Sidebar";
import { ReactNode } from "react";

export const metadata = {
  title: "Admin Dashboard - LP2MGI",
  robots: "noindex, nofollow", // Keep admin out of search engines
};

export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
