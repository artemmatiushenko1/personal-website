const LOCAL_HOST = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/;

/**
 * The development server can also be opened from other devices on the same
 * network, to try the site on a phone. The admin page is not for them.
 */
export const isLocalRequest = (headers) =>
  process.env.NODE_ENV === 'development' &&
  LOCAL_HOST.test(headers.get('host') ?? '');
