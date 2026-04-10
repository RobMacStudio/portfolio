"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("sys_auth");
  redirect("/login");
}

export async function authenticate(
  _prevState: { error: string } | null,
  formData: FormData
): Promise<{ error: string }> {
  const passphrase = (formData.get("passphrase") as string | null)?.trim() ?? "";
  const expected = process.env.AUTH_PASSPHRASE ?? "VANGUARD";

  if (!passphrase) {
    return { error: "INPUT_REQUIRED" };
  }

  // Case-insensitive comparison
  if (passphrase.toUpperCase() !== expected.toUpperCase()) {
    return { error: "ACCESS_DENIED // INVALID_CREDENTIALS" };
  }

  const cookieStore = await cookies();
  cookieStore.set("sys_auth", "1", {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
    sameSite: "lax",
  });

  redirect("/");
}
