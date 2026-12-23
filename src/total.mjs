/** Return the sum of the provided numbers. */
export function total(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0);
}
