import { getAdminSupabase } from "@/lib/supabase-admin";

export default async function AdminDashboard() {
  const supabase = getAdminSupabase();
  
  // Fetch some quick stats
  const [
    { count: newsCount },
    { count: membersCount },
    { count: teamsCount },
    { count: publicationsCount }
  ] = await Promise.all([
    supabase.from("news").select("*", { count: "exact", head: true }),
    supabase.from("team_members").select("*", { count: "exact", head: true }),
    supabase.from("teams").select("*", { count: "exact", head: true }),
    supabase.from("publications").select("*", { count: "exact", head: true }),
  ]);

  const stats = [
    { label: "News Articles", value: newsCount || 0 },
    { label: "Team Members", value: membersCount || 0 },
    { label: "Research Teams", value: teamsCount || 0 },
    { label: "Publications", value: publicationsCount || 0 },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-3xl font-semibold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Welcome to the LP2MGI Admin Panel</h2>
        <p className="text-gray-600 dark:text-gray-300">
          Use the sidebar on the left to navigate between different sections of the website. 
          Changes made here will automatically be written to the database and reflected on the live site.
        </p>
      </div>
    </div>
  );
}
