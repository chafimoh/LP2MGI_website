import { adminConfig } from "@/lib/admin-config";
import { getAdminSupabase } from "@/lib/supabase-admin";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { saveRecord } from "../actions";

export default async function AdminFormView({ 
  params 
}: { 
  params: Promise<{ table: string; id: string }> 
}) {
  const { table, id } = await params;
  const config = adminConfig[table];

  if (!config) {
    notFound();
  }

  const isNew = id === "new";
  let record: any = {};

  if (!isNew) {
    const supabase = getAdminSupabase();
    const { data, error } = await supabase
      .from(config.tableName)
      .select("*")
      .eq(config.primaryKey, id)
      .single();
      
    if (error || !data) {
      notFound();
    }
    record = data;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <Link 
          href={`/admin/${table}`}
          className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 bg-white dark:bg-gray-800 rounded-full shadow-sm"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {isNew ? `Add New ${config.label}` : `Edit ${config.label}`}
        </h1>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
        <form action={saveRecord} className="space-y-6">
          <input type="hidden" name="table" value={table} />
          <input type="hidden" name="id" value={isNew ? "new" : id} />

          {config.fields.map((field) => (
            <div key={field.name} className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {field.label} {field.required && <span className="text-red-500">*</span>}
              </label>

              {field.type === "text" && (
                <input
                  type="text"
                  name={field.name}
                  defaultValue={record[field.name] || ""}
                  required={field.required}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              )}

              {field.type === "number" && (
                <input
                  type="number"
                  name={field.name}
                  defaultValue={record[field.name] || ""}
                  required={field.required}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              )}

              {field.type === "textarea" && (
                <textarea
                  name={field.name}
                  defaultValue={record[field.name] || ""}
                  required={field.required}
                  rows={4}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              )}

              {field.type === "richtext" && (
                <textarea
                  name={field.name}
                  defaultValue={record[field.name] || ""}
                  required={field.required}
                  rows={10}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white font-mono text-sm"
                  placeholder="Supports Markdown/HTML..."
                />
              )}

              {field.type === "boolean" && (
                <div className="flex items-center mt-2">
                  <input
                    type="checkbox"
                    name={field.name}
                    defaultChecked={record[field.name] === true}
                    className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">Yes</span>
                </div>
              )}

              {field.type === "date" && (
                <input
                  type="date"
                  name={field.name}
                  defaultValue={record[field.name] ? new Date(record[field.name]).toISOString().split('T')[0] : ""}
                  required={field.required}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              )}

              {field.type === "image" && (
                <div className="space-y-3">
                  {record[field.name] && (
                    <div className="flex items-center space-x-4">
                      <img src={record[field.name]} alt="Current" className="h-20 w-20 object-cover rounded shadow" />
                      <span className="text-sm text-gray-500 dark:text-gray-400">Current Image</span>
                    </div>
                  )}
                  <input
                    type="hidden"
                    name={field.name}
                    value={record[field.name] || ""}
                  />
                  <input
                    type="file"
                    name={`${field.name}_file`}
                    accept="image/*"
                    className="block w-full text-sm text-gray-500 dark:text-gray-400
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-md file:border-0
                      file:text-sm file:font-semibold
                      file:bg-blue-50 file:text-blue-700
                      hover:file:bg-blue-100
                      dark:file:bg-gray-700 dark:file:text-gray-300"
                  />
                  <p className="text-xs text-gray-500">Upload a new image to replace the current one.</p>
                </div>
              )}
            </div>
          ))}

          <div className="pt-6 border-t border-gray-200 dark:border-gray-700 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Save className="mr-2 h-4 w-4" />
              Save Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
