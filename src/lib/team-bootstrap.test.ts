import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  select: vi.fn(),
  upsert: vi.fn(),
  createUser: vi.fn(),
  listUsers: vi.fn(),
  updateUserById: vi.fn(),
}));

vi.mock('@tanstack/react-start', () => ({
  createServerFn: () => ({
    inputValidator: () => ({ handler: (handler: unknown) => handler }),
  }),
}));
vi.mock('@/integrations/supabase/client.server', () => ({
  supabaseAdmin: {
    from: () => ({ select: mocks.select, upsert: mocks.upsert }),
    auth: { admin: { createUser: mocks.createUser, listUsers: mocks.listUsers, updateUserById: mocks.updateUserById } },
  },
}));

import { ensureConfiguredTeamAccount } from './team-bootstrap.functions';

const invoke = ensureConfiguredTeamAccount as unknown as (input: { data: { password: string } }) => Promise<{ ok: boolean; secret?: string }>;
// The owner's chosen team password, fixed in the project so a remix keeps it.
const input = { data: { password: '686434' } };

beforeEach(() => {
  vi.resetAllMocks();
  mocks.select.mockResolvedValue({ count: 0, error: null });
  mocks.createUser.mockResolvedValue({ data: { user: { id: 'test-user' } }, error: null });
  mocks.listUsers.mockResolvedValue({ data: { users: [] }, error: null });
  mocks.updateUserById.mockResolvedValue({ data: { user: { id: 'test-user' } }, error: null });
  mocks.upsert.mockResolvedValue({ error: null });
});
afterEach(() => vi.unstubAllEnvs());

describe('configured team access', () => {
  it('rejects arbitrary passwords before privileged account access', async () => {
    expect(await invoke({ data: { password: 'another-fictional-password' } })).toEqual({ ok: false });
    expect(mocks.select).not.toHaveBeenCalled();
    expect(mocks.createUser).not.toHaveBeenCalled();
  });
  it('accepts 686434 even when no secret is stored, as after a remix', async () => {
    vi.stubEnv('NEMPO_TEAM_BOOTSTRAP_PASSWORD', '');
    const res = await invoke(input);
    expect(res.ok).toBe(true);
    expect(res.secret).toMatch(/^Nt-[0-9a-f]{64}$/);
    expect(mocks.createUser).toHaveBeenCalledWith({ email: 'nempoteam@nempo.id', password: res.secret, email_confirm: true });
  });
  it('ignores a different stored secret so the team password never changes', async () => {
    vi.stubEnv('NEMPO_TEAM_BOOTSTRAP_PASSWORD', 'another-fictional-password');
    expect(await invoke({ data: { password: 'another-fictional-password' } })).toEqual({ ok: false });
    expect(mocks.createUser).not.toHaveBeenCalled();
  });
  it('creates only nempoteam with manager access, never admin', async () => {
    const res = await invoke(input);
    expect(res.ok).toBe(true);
    expect(mocks.createUser).toHaveBeenCalledWith({ email: 'nempoteam@nempo.id', password: res.secret, email_confirm: true });
    expect(mocks.upsert).toHaveBeenCalledWith({ user_id: 'test-user', role: 'manager' });
    expect(mocks.upsert).not.toHaveBeenCalledWith(expect.objectContaining({ role: 'admin' }));
  });
  it('never recreates accounts when team membership already exists', async () => {
    mocks.select.mockResolvedValue({ count: 1, error: null });
    const res = await invoke(input);
    expect(res.ok).toBe(true);
    expect(res.secret).toMatch(/^Nt-[0-9a-f]{64}$/);
    expect(mocks.createUser).not.toHaveBeenCalled();
    expect(mocks.upsert).not.toHaveBeenCalled();
  });
  it('fails closed when membership cannot be counted', async () => {
    mocks.select.mockResolvedValue({ count: null, error: { message: 'unavailable' } });
    await expect(invoke(input)).rejects.toThrow('Login belum tersedia');
    expect(mocks.createUser).not.toHaveBeenCalled();
  });
  it('never overwrites an existing identity after a conflicting creation', async () => {
    mocks.createUser.mockResolvedValue({ data: { user: null }, error: { message: 'exists' } });
    expect(await invoke(input)).toEqual({ ok: false });
    expect(mocks.upsert).not.toHaveBeenCalled();
  });
  it('aligns password and grants team membership when nempoteam auth user already exists', async () => {
    mocks.createUser.mockResolvedValue({ data: { user: null }, error: { code: 'email_exists' } });
    mocks.listUsers.mockResolvedValue({ data: { users: [{ id: 'existing-team', email: 'nempoteam@nempo.id' }] }, error: null });
    const res = await invoke(input);
    expect(res.ok).toBe(true);
    expect(mocks.updateUserById).toHaveBeenCalledWith('existing-team', { password: res.secret });
    expect(mocks.upsert).toHaveBeenCalledWith({ user_id: 'existing-team', role: 'manager' });
  });
});