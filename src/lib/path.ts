/** Prefix an internal root path with Astro's configured base. External URLs pass through. */
export function path(target: string) {
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(target)) return target;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${target.startsWith("/") ? target : `/${target}`}`;
}
