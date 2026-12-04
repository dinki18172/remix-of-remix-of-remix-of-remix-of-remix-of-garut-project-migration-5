import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ upsert: vi.fn(), createUser: vi.fn() }));
vi.mock('@tanstack/react-start', () => ({
  createServerFn: () => ({ inputValidator: () => ({ handler: (handler: unknown) => handler }) }),
}));
vi.mock('@/integrations/supabase/client.server', () => ({
  supabaseAdmin: { from: () => ({ upsert: mocks.upsert }), auth: { admin: { createUser: mocks.createUser } } },
}));

import { ensureConfiguredAdminAccount } from './admin-bootstrap.functions';
const invoke = ensureConfiguredAdminAccount as unknown as (i: { data: { id: string; password: string } }) => Promise<{ ok: boolean; secret?: string }>;

beforeEach(() => {
  vi.resetAllMocks();
  mocks.upsert.mockResolvedValue({ error: null });
  mocks.createUser.mockResolvedValue({ data: { user: { id: 'u1' } }, error: null });
});

describe('fixed CMS admin password', () => {
  it('opens the nempoadmin account with the fixed password 160196', async () => {
    const r = await invoke({ data: { id: 'nempoadmin', password: '160196' } });
    expect(r.ok).toBe(true);
    expect(mocks.createUser).toHaveBeenCalledOnce();
  });
  it('rejects any other password without touching accounts', async () => {
    expect(await invoke({ data: { id: 'nempoadmin', password: '999999' } })).toEqual({ ok: false });
    expect(mocks.createUser).not.toHaveBeenCalled();
  });
  it('gives the same stored password on every remix', async () => {
    const a = await invoke({ data: { id: 'nempoadmin', password: '160196' } });
    const b = await invoke({ data: { id: 'nempoadmin', password: '160196' } });
    expect(a.secret).toBe(b.secret);
  });
});
