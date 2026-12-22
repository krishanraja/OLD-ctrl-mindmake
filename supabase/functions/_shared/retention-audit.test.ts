import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { recordRetentionRun } from './retention-audit';

/** As supabase-js behaves: the builder can be awaited, and has no .catch. */
const store = (outcome: { error: { message: string } | null } | Error) => {
  const insert = vi.fn((_row: Record<string, unknown>) => ({
    then: (resolve: (value: { error: { message: string } | null }) => unknown, reject: (reason: unknown) => unknown) =>
      outcome instanceof Error ? reject(outcome) : resolve(outcome),
  }) as unknown as PromiseLike<{ error: { message: string } | null }>);
  return { insert, db: { from: vi.fn(() => ({ insert })) } };
};

describe('the retention audit row', () => {
  it('stores what the run did', async () => {
    const { db, insert } = store({ error: null });
    expect(await recordRetentionRun(db, { expired_cache: { cleaned: 0 } }, '2026-12-22T03:15:00.000Z')).toBeNull();
    expect(db.from).toHaveBeenCalledWith('data_audit_log');
    expect(insert).toHaveBeenCalledWith({
      action_type: 'DELETE',
      table_name: 'RETENTION_CLEANUP',
      metadata: { results: { expired_cache: { cleaned: 0 } }, run_at: '2026-12-22T03:15:00.000Z', trigger: 'scheduled' },
    });
  });

  it('reports a refused or failed write instead of hiding it', async () => {
    expect(await recordRetentionRun(store({ error: { message: 'permission denied' } }).db, {}, 'now')).toBe('permission denied');
    expect(await recordRetentionRun(store(new Error('network down')).db, {}, 'now')).toBe('network down');
  });

  it('is what the nightly job uses, with no .catch on a query builder', () => {
    const job = readFileSync('supabase/functions/cleanup-expired-data/index.ts', 'utf8');
    expect(job).toContain('await recordRetentionRun(supabase, results,');
    expect(job).not.toContain('.catch(');
  });
});
