export function withEnterKey(e: React.KeyboardEvent, fn: () => void, preventDefault = false) {
  if (e.key === "Enter") {
    if (fn) fn();
    if (preventDefault) e.preventDefault();
  }
}
