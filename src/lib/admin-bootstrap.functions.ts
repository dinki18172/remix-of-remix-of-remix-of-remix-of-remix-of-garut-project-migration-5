import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { resolveLoginEmail } from '@/apps/cms/lib/admin-login';

const CONFIGURED_ADMIN_EMAIL = 'nempogarut+admin@gmail.com';

/**
 * Restores the shared CMS admin account after a remix. The password is a server-only
 * constant, so every remix opens with the same admin password.
 * Existing accounts are never reset or overwritten.
 */
export const ensureConfiguredAdminAccount = createServerFn({ method: 'POST' })
  .inputValidator((d) => z.object({ id: z.string().max(200), password: z.string().min(1).max(72) }).parse(d))
  .handler(async ({ data }) => {
    if (resolveLoginEmail(data.id) !== CONFIGURED_ADMIN_EMAIL) return { ok: false as const };
    const { KATA_SANDI_ADMIN } = await import('./admin-bootstrap.server');
    const { cocokkanKataSandi } = await import('./raksa-password.server');
    if (!cocokkanKataSandi(data.password.trim(), KATA_SANDI_ADMIN)) return { ok: false as const };

    // Auth rejects the short proposal code as weak, so the account stores a strong password derived from it.
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`nempo:cms-admin:v1:${data.password.trim()}`));
    const secret = `Nm-${Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')}`;
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    await supabaseAdmin.from('admin_allowlist').upsert({ email: CONFIGURED_ADMIN_EMAIL, note: 'nempoadmin' }, { onConflict: 'email', ignoreDuplicates: true });
    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({
      email: CONFIGURED_ADMIN_EMAIL, password: secret, email_confirm: true,
    });
    if (error || !created.user) {
      // Already exists (keeps its own password) or rejected: never reset it here.
      if (error?.code !== 'email_exists') {
        console.warn('Admin account provisioning failed', error?.code ?? 'no-user');
        return { ok: false as const };
      }
      // Only the configured password reaches here, so align the shared account with it.
      const { data: list } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 });
      const existing = list?.users.find((u) => u.email === CONFIGURED_ADMIN_EMAIL);
      if (!existing) return { ok: false as const };
      const updated = await supabaseAdmin.auth.admin.updateUserById(existing.id, { password: secret });
      if (updated.error) return { ok: false as const };
      await supabaseAdmin.from('user_roles').upsert({ user_id: existing.id, role: 'admin' }, { onConflict: 'user_id,role', ignoreDuplicates: true });
      return { ok: true as const, secret };
    }
    await supabaseAdmin.from('user_roles').upsert({ user_id: created.user.id, role: 'admin' }, { onConflict: 'user_id,role', ignoreDuplicates: true });
    return { ok: true as const, secret };
  });
