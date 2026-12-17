type LegacyLocation = Pick<Location, 'origin' | 'pathname' | 'search' | 'hash'>

export function legacyDestination(location: LegacyLocation, base: string): string | undefined {
  if (location.pathname !== base && location.pathname !== base.slice(0, -1)) return
  if (!location.hash.startsWith('#/') || location.hash.startsWith('#//')) return

  const target = new URL(location.origin + base + location.hash.slice(2))
  if (target.origin !== location.origin || !target.pathname.startsWith(base)) return

  target.pathname = target.pathname.replace(/\/+$/, '') + '/'
  if (!target.search) target.search = location.search
  return target.href
}
