/** The words that the report shows for a run. */
export function runLabel(summary) {
  return `${summary.count} receipts in ${summary.durationMs} ms`;
}
