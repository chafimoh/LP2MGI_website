"use server";

import { createSession, logout } from "@/lib/session";
import { redirect } from "next/navigation";

export async function loginAction(formData: FormData) {
  const password = formData.get("password") as string;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword) {
    return { error: "ADMIN_PASSWORD is not set on the server." };
  }

  if (password === adminPassword) {
    await createSession();
    redirect("/admin");
  } else {
    return { error: "Invalid password" };
  }
}

export async function logoutAction() {
  await logout();
  redirect("/admin/login");
}
