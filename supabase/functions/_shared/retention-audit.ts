// The audit row for one retention run (cleanup-expired-data). A query builder is
// awaitable but has no .catch, so chaining one threw after the clean-up had run:
// every nightly run answered 500 and no audit row was ever written.
type AuditStore = {
  from: (table: string) => {
    insert: (row: Record<string, unknown>) => PromiseLike<{ error: { message: string } | null }>;
  };
};

/** Writes the row and returns why it could not, or null once it is stored. */
export async function recordRetentionRun(
  db: AuditStore,
  results: Record<string, unknown>,
  runAt: string,
): Promise<string | null> {
  try {
    const { error } = await db.from('data_audit_log').insert({
      action_type: 'DELETE',
      table_name: 'RETENTION_CLEANUP',
      metadata: { results, run_at: runAt, trigger: 'scheduled' },
    });
    return error ? error.message : null;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
}
