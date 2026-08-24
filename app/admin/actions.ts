"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { getServiceRoleClient } from "@/lib/supabaseClient";
import { adminCookieName } from "@/lib/adminAuth";
import type { SightingStatus, CaseStatus } from "@/lib/types";

export async function login(formData: FormData) {
  const password = String(formData.get("password") || "");
  const expected = process.env.ADMIN_PASSWORD;
  if (expected && password === expected) {
    cookies().set(adminCookieName(), password, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 12, // 12h
      path: "/",
    });
  }
  revalidatePath("/admin");
}

export async function logout() {
  cookies().delete(adminCookieName());
  revalidatePath("/admin");
}

export async function updateSightingStatus(id: string, status: SightingStatus) {
  const db = getServiceRoleClient();
  if (!db) return;
  await db.from("sightings").update({ status }).eq("id", id);
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function updateAdminNotes(id: string, formData: FormData) {
  const db = getServiceRoleClient();
  if (!db) return;
  const notes = String(formData.get("notes") || "");
  await db.from("sightings").update({ admin_notes: notes }).eq("id", id);
  revalidatePath("/admin");
}

export async function togglePhotoPublished(id: string, published: boolean) {
  const db = getServiceRoleClient();
  if (!db) return;
  await db.from("sightings").update({ photo_published: published }).eq("id", id);
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function deleteSighting(id: string) {
  const db = getServiceRoleClient();
  if (!db) return;
  await db.from("sightings").delete().eq("id", id);
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function updateCaseStatus(formData: FormData) {
  const db = getServiceRoleClient();
  if (!db) return;
  const status = String(formData.get("status") || "desaparecidos") as CaseStatus;
  const note = String(formData.get("note") || "");
  await db.from("case_state").upsert({ id: 1, status, note: note || null, updated_at: new Date().toISOString() });
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function addMapPoint(formData: FormData) {
  const db = getServiceRoleClient();
  if (!db) return;
  await db.from("map_points").insert({
    type: String(formData.get("type") || "busqueda"),
    label: String(formData.get("label") || ""),
    description: String(formData.get("description") || ""),
    address: String(formData.get("address") || ""),
  });
  revalidatePath("/admin");
  revalidatePath("/");
}
