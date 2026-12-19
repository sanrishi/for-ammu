/**
 * Resolve a file from /public against the app's deployed base path.
 * In dev that is "/"; the production build targets "/for-ammu/" so the
 * site works when GitHub Pages serves it from a project sub-path.
 */
export function asset(path) {
  return `${import.meta.env.BASE_URL}${String(path).replace(/^\/+/, '')}`
}
