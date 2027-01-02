/** At most `max` tries per address in `windowMs`. Kept in the memory of one server, so it slows a flood but does not replace a firewall rule. */
export function limiter(max = 5, windowMs = 10 * 60_000) {
  const seen = new Map<string, number[]>();
  return (key: string, now = Date.now()) => {
    if (seen.size > 5000) seen.clear();
    const recent = (seen.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= max) { seen.set(key, recent); return false; }
    seen.set(key, [...recent, now]); return true;
  };
}
