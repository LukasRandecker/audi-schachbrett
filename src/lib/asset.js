/** Entfernt einen fuehrenden Slash, weil BASE_URL schon auf "/" endet und sonst ein doppelter entsteht. */
export function asset(path = "") {
  return `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, "")}`;
}
