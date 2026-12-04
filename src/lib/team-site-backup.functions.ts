import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import {
  BACKUP_TABLES,
  backupFileName,
  buildBackupFile,
  fetchAllRows,
  orderColumn,
  type BackupStoredFile,
  type BackupTable,
  type BackupTableResult,
} from './backup';

/** Storage buckets the site writes to; their object list travels with the backup so nothing is silently lost. */
const BUCKETS = ['yearbook-moments', 'team-documents', 'event-posters', 'lomba-pendaftaran'] as const;

/** Active membership only, read through own-row RLS so the caller's own session decides. */
async function requireActiveTeamMember(supabase: {
  from: (table: 'team_members') => any;
}, userId: string): Promise<void> {
  const { data, error } = await supabase.from('team_members').select('active').eq('user_id', userId).maybeSingle();
  if (error || data?.active !== true) {
    throw new Error('Hanya anggota tim aktif yang bisa mengunduh cadangan situs.');
  }
}

/** Walks a bucket recursively and records every stored object's path and size. */
async function listStoredFiles(admin: any): Promise<BackupStoredFile[]> {
  const files: BackupStoredFile[] = [];
  for (const bucket of BUCKETS) {
    const prefixes: string[] = [''];
    while (prefixes.length) {
      const prefix = prefixes.pop() as string;
      let offset = 0;
      for (;;) {
        const { data, error } = await admin.storage.from(bucket).list(prefix, {
          limit: 1000,
          offset,
          sortBy: { column: 'name', order: 'asc' },
        });
        if (error || !data) break;
        for (const item of data as { name: string; id: string | null; metadata?: { size?: number } }[]) {
          const path = prefix ? `${prefix}/${item.name}` : item.name;
          if (item.id === null) prefixes.push(path);
          else files.push({ bucket, path, size: item.metadata?.size ?? 0 });
        }
        if (data.length < 1000) break;
        offset += 1000;
      }
    }
  }
  return files;
}

/** The site's own stylesheet, so the look of the site travels with its data. */
async function readDesignFiles(): Promise<Record<string, string>> {
  const files: Record<string, string> = {};
  try {
    const css = await import('@/styles.css?raw');
    if (typeof css.default === 'string') files['src/styles.css'] = css.default;
  } catch {
    // Design text is unavailable in this build; the data backup still stands on its own.
  }
  return files;
}

/**
 * One portable copy of everything the site holds: every content table, the site design,
 * and a listing of the files stored in each bucket. The copy travels as text so the
 * transport never has to guess about unknown column values.
 */
export const unduhCadanganSitus = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await requireActiveTeamMember(context.supabase, context.userId);
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');

    const results = {} as Record<BackupTable, BackupTableResult>;
    for (const table of BACKUP_TABLES) {
      try {
        const rows = await fetchAllRows(async (from, to) => {
          const { data, error } = await (supabaseAdmin.from(table as any) as any)
            .select('*')
            .order(orderColumn(table))
            .range(from, to);
          if (error) throw new Error(error.message);
          return (data ?? []) as Record<string, unknown>[];
        });
        results[table] = { rows, expected: rows.length };
      } catch (e) {
        results[table] = { rows: [], expected: null, error: e instanceof Error ? e.message : 'tidak terbaca' };
      }
    }

    const design = await readDesignFiles();
    const stored = await listStoredFiles(supabaseAdmin);
    const file = buildBackupFile(results, new Date(), design);

    return {
      json: JSON.stringify({ ...file, files: stored }, null, 2),
      fileName: backupFileName(),
      tables: file.summary.tables,
      totalRows: file.summary.totalRows,
      storedFiles: stored.length,
      complete: file.summary.complete,
      problems: file.summary.problems,
    };
  });
