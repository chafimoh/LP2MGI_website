import { adminConfig } from "@/lib/admin-config";
import { getAdminSupabase } from "@/lib/supabase-admin";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus, Edit, Trash2 } from "lucide-react";
import { deleteRecord } from "./actions";

export default async function AdminTableView({ params }: { params: Promise<{ table: string }> }) {
  const table = (await params).table;
  const config = adminConfig[table];

  if (!config) {
    notFound();
  }

  const supabase = getAdminSupabase();
  const { data: records, error } = await supabase
    .from(config.tableName)
    .select("*")
    .order(config.primaryKey, { ascending: false });

  if (error) {
    console.error("Error fetching table data:", error);
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{config.label}</h1>
        <Link 
          href={`/admin/${table}/new`}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add New
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  {config.fields.find(f => f.name === config.displayField)?.label || "Name"}
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {records?.map((record) => (
                <tr key={record[config.primaryKey]}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {record[config.primaryKey]}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {record[config.displayField]}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-3">
                      <Link 
                        href={`/admin/${table}/${record[config.primaryKey]}`}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        <Edit className="h-5 w-5" />
                      </Link>
                      <form action={deleteRecord}>
                        <input type="hidden" name="table" value={table} />
                        <input type="hidden" name="id" value={record[config.primaryKey]} />
                        <button 
                          type="submit"
                          className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                          onClick={(e) => {
                            if(!confirm("Are you sure you want to delete this record?")) e.preventDefault();
                          }}
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {(!records || records.length === 0) && (
                <tr>
                  <td colSpan={3} className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
