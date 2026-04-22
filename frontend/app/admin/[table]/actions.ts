"use server";

import { adminConfig } from "@/lib/admin-config";
import { getAdminSupabase } from "@/lib/supabase-admin";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function deleteRecord(formData: FormData) {
  const table = formData.get("table") as string;
  const id = formData.get("id") as string;
  
  const config = adminConfig[table];
  if (!config || !id) return;

  const supabase = getAdminSupabase();
  const { error } = await supabase.from(config.tableName).delete().eq(config.primaryKey, id);

  if (error) {
    console.error("Delete error:", error);
    throw new Error(error.message);
  }

  revalidatePath(`/admin/${table}`);
  // Also revalidate the main site
  revalidatePath("/");
}

export async function saveRecord(formData: FormData) {
  const table = formData.get("table") as string;
  const id = formData.get("id") as string; // if empty, it's a new record
  
  const config = adminConfig[table];
  if (!config) throw new Error("Invalid table");

  const supabase = getAdminSupabase();
  
  // Build the payload dynamically
  const payload: Record<string, any> = {};
  
  for (const field of config.fields) {
    const value = formData.get(field.name);
    
    if (field.type === "boolean") {
      payload[field.name] = formData.get(field.name) === "on";
    } else if (field.type === "number") {
      payload[field.name] = value ? Number(value) : null;
    } else if (field.type === "date") {
      payload[field.name] = value ? value : null;
    } else {
      // text, textarea, richtext, image URL (string)
      if (value !== null) {
        payload[field.name] = value;
      }
    }
  }

  // Handle Image Upload if a file was provided instead of a string
  for (const field of config.fields) {
    if (field.type === "image") {
      const fileEntry = formData.get(`${field.name}_file`) as File;
      if (fileEntry && fileEntry.size > 0) {
        // We have a file to upload!
        const ext = fileEntry.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;
        const filePath = `${table}/${fileName}`;
        
        const { error: uploadError, data } = await supabase.storage
          .from("media")
          .upload(filePath, fileEntry, { upsert: true });
          
        if (uploadError) {
          console.error("Upload error:", uploadError);
          throw new Error(uploadError.message);
        }
        
        const { data: publicUrlData } = supabase.storage.from("media").getPublicUrl(filePath);
        payload[field.name] = publicUrlData.publicUrl;
      }
    }
  }

  let error;
  if (id && id !== "new") {
    // Update
    const { error: updateError } = await supabase
      .from(config.tableName)
      .update(payload)
      .eq(config.primaryKey, id);
    error = updateError;
  } else {
    // Insert
    const { error: insertError } = await supabase
      .from(config.tableName)
      .insert([payload]);
    error = insertError;
  }

  if (error) {
    console.error("Save error:", error);
    throw new Error(error.message);
  }

  revalidatePath(`/admin/${table}`);
  revalidatePath("/");
  redirect(`/admin/${table}`);
}
