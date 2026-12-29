/** How long a run took on average. */
export function averageMs({ count, durationMs }) {
  return durationMs / count;
}
