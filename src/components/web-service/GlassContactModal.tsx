"use client";

/**
 * Legacy modal module replaced by `#contact` (`WebServiceContact`).
 * Kept as a zero-byte-impact no-op client module so an active `next dev --webpack`
 * session's `FlightClientEntryPlugin` cache resolves cleanly without restarting.
 */
export function GlassContactModal() {
  return null;
}

export function OpenContactModalButton() {
  return null;
}
