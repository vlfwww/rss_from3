export function errorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'status' in error) {
    return `Request failed (${String(error.status)}).`;
  }
  return 'Please try again.';
}
