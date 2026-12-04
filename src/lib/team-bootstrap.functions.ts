import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { teamLoginAddress } from './team-login';

const FIRST_TEAM_ID = 'nempoteam';

/** Restore only the configured shared account; never let visitors choose its password. */
export const ensureConfiguredTeamAccount = createServerFn({ method: 'POST' })
  .inputValidator((d) => z.object({ password: z.string().min(6).max(72) }).parse(d))
  .handler(async ({ data }) => {
    // The owner's fixed team password lives in the project so it survives a remix.
    const { KATA_SANDI_TIM } = await import('./team-bootstrap.server');
    const configuredPassword = KATA_SANDI_TIM;
    const encoder = new TextEncoder();
    const [expected, supplied] = await Promise.all([
      crypto.subtle.digest('SHA-256', encoder.encode(configuredPassword)),
      crypto.subtle.digest('SHA-256', encoder.encode(data.password.trim())),
    ]);
    const a = new Uint8Array(expected);
    const b = new Uint8Array(supplied);
    let difference = 0;
    for (let index = 0; index < a.length; index++) difference |= (a[index] ?? 0) ^ (b[index] ?? 0);
    if (difference !== 0) return { ok: false as const };

    // Auth rejects the short team password as weak, so the account stores a strong password derived from it.
    const derived = await crypto.subtle.digest('SHA-256', encoder.encode(`nempo:team:v1:${configuredPassword}`));
    const secret = `Nt-${Array.from(new Uint8Array(derived), (byte) => byte.toString(16).padStart(2, '0')).join('')}`;
    const email = teamLoginAddress(FIRST_TEAM_ID);

    // The server-held credential authorizes provisioning this one identity, not CMS admin.
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { count, error: countError } = await supabaseAdmin.from('team_members').select('user_id', { count: 'exact', head: true });
    if (countError || count === null) throw new Error('Login belum tersedia. Silakan coba lagi.');
    if (count > 0) return { ok: true as const, secret };
    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({
      email, password: secret, email_confirm: true,
    });
    let id = created.user?.id;
    if (error || !id) {
      if (error?.code !== 'email_exists') {
        console.warn('Team account provisioning failed', error?.code ?? 'no-user');
        return { ok: false as const };
      }
      const { data: list } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 });
      const existing = list?.users.find((u) => u.email === email);
      if (!existing) return { ok: false as const };
      const updated = await supabaseAdmin.auth.admin.updateUserById(existing.id, { password: secret });
      if (updated.error) return { ok: false as const };
      id = existing.id;
    }
    const steps = [
      await supabaseAdmin.from('profiles').upsert({ id, username: FIRST_TEAM_ID, display_name: 'Nempo Team' }),
      await supabaseAdmin.from('team_members').upsert({ user_id: id, active: true }),
      await supabaseAdmin.from('team_access_roles').upsert({ user_id: id, role: 'manager' }),
    ];
    const failed = steps.find((s) => s.error);
    if (failed) throw new Error('Akses tim belum tersedia. Silakan coba lagi.');
    return { ok: true as const, secret };
  });
