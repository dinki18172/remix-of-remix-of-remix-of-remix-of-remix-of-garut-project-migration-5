import { createHash, timingSafeEqual } from "node:crypto";

// Owner request: the GGS admin CMS opens with one built-in password, no accounts.
const GGS_ADMIN_PASSWORD = "10203040";

export function cocokkanSandiAdminGgs(input: string): boolean {
  return timingSafeEqual(
    createHash("sha256").update(input, "utf8").digest(),
    createHash("sha256").update(GGS_ADMIN_PASSWORD, "utf8").digest(),
  );
}

/** Domain-separated session key derived from the runtime-managed key, never from the password. */
export function kunciSesiAdminGgs(managedKey: string): string {
  if (!managedKey) throw new Error("Kunci sesi admin GGS belum tersedia.");
  return createHash("sha256").update(`nempo:ggs-admin-session:v1:${managedKey}`, "utf8").digest("hex");
}
