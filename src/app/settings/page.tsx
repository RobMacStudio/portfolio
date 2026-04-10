import { cookies } from "next/headers";
import { SettingsClient } from "./SettingsClient";

export default async function SettingsPage() {
  // Read server-side values to pass down as read-only status
  const cookieStore = await cookies();
  const sessionActive = cookieStore.get("sys_auth")?.value === "1";

  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL ?? "(not set)";
  const strapiTokenSet = !!(process.env.STRAPI_API_TOKEN);
  const authPassphraseSet = !!(process.env.AUTH_PASSPHRASE);

  return (
    <SettingsClient
      sessionActive={sessionActive}
      strapiUrl={strapiUrl}
      strapiTokenSet={strapiTokenSet}
      authPassphraseSet={authPassphraseSet}
    />
  );
}
