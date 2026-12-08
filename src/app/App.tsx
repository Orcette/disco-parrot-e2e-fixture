export function markReady(root: ParentNode): void {
  root.querySelector("button")?.setAttribute("data-ready", "true");
}
