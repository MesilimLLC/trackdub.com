/** Result shape of a D1 write; only the changed-row count matters here. */
export type WaitlistInsertResult = { meta?: { changes?: number } } | null | undefined;

/**
 * A confirmation email is sent only for a signup that created a new row.
 * A repeat request for an address already on the list changes nothing, so it
 * must not trigger another message to that address. An unknown count is
 * treated as "nothing new" so the safe outcome is no email.
 */
export function isNewWaitlistSignup(result: WaitlistInsertResult): boolean {
  const changes = result?.meta?.changes;
  return typeof changes === "number" && changes > 0;
}
