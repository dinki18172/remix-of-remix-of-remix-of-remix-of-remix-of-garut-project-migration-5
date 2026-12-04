import type { ClientPackage } from './client-package';
import { clientHotelRecovery } from './client-hotel-recovery.server';
import { findTravelPlan } from './travel-plan-access.server';

/** Read-only remix recovery: code-gated bundled content survives missing Cloud data. */
export async function resolveClientPlan(code: string, readPackage: () => Promise<ClientPackage | null>) {
  const plan = findTravelPlan(code);
  let clientPackage: ClientPackage | null;
  try {
    clientPackage = await readPackage();
  } catch {
    if (!plan) throw new Error('Paket belum dapat dibuka.');
    clientPackage = null;
  }
  return {
    plan: plan ? structuredClone(plan) : null,
    clientPackage: clientPackage ?? (plan ? structuredClone(clientHotelRecovery) : null),
  };
}