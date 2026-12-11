/** Turns an RTK Query error into a message for the user. */
export function getErrorMessage(error: unknown, fallback: string): string {
  const { status, data } = error as { status?: unknown; data?: { message?: string } };

  if (status === 'FETCH_ERROR') {
    return 'Cannot reach the server. Check your connection.';
  }

  return data?.message ?? fallback;
}
