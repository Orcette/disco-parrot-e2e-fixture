export function rebate(total) {
  return total > 0 ? Math.round(total * 2) / 100 : 0;
}
