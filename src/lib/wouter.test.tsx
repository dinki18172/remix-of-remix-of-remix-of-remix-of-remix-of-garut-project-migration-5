// @vitest-environment jsdom
import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useLocation } from './wouter';

const routing = vi.hoisted(() => ({
  state: { location: { pathname: '/' }, matches: [{ pathname: '/' }] },
  history: { push: vi.fn(), replace: vi.fn() },
}));

vi.mock('@tanstack/react-router', () => ({
  useRouterState: ({ select }: { select: (state: typeof routing.state) => unknown }) => select(routing.state),
  useRouter: () => ({ history: routing.history }),
}));

describe('committed compatibility route', () => {
  beforeEach(() => {
    routing.state = { location: { pathname: '/' }, matches: [{ pathname: '/' }] };
  });

  it('keeps the home pathname while the login route is pending', () => {
    routing.state.location.pathname = '/team';
    const { result, rerender } = renderHook(() => useLocation());
    expect(result.current[0]).toBe('/');
    routing.state.matches = [{ pathname: '/' }, { pathname: '/team' }];
    rerender();
    expect(result.current[0]).toBe('/team');
  });

  it('keeps the admin pathname while leaving the admin workspace', () => {
    routing.state = { location: { pathname: '/team' }, matches: [{ pathname: '/' }, { pathname: '/admin' }] };
    const { result } = renderHook(() => useLocation());
    expect(result.current[0]).toBe('/admin');
  });
});