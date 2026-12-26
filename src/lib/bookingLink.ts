export const BOOKING_PATH = '/book-call';
const STORAGE_KEY = 'vyson-booking';

let current = '';

/**
 * The booking link carries the enquiry after the #. This takes it out of the address before
 * anything else runs, so that analytics never sees it, and keeps it for a page reload.
 */
export function takeBookingToken(): void {
  const { hash, pathname, search } = window.location;
  if (pathname.replace(/\/$/, '') !== BOOKING_PATH || hash.length < 2) return;
  current = hash.slice(1);
  window.history.replaceState(window.history.state, '', pathname + search);
  try {
    sessionStorage.setItem(STORAGE_KEY, current);
  } catch {
    // Storage is blocked: the link still works until the page is reloaded.
  }
}

export function bookingToken(): string {
  try {
    return current || sessionStorage.getItem(STORAGE_KEY) || '';
  } catch {
    return current;
  }
}
