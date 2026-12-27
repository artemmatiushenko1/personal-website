/**
 * @param date - date string in YYYY-MM-DD format
 * @returns the date as text, for example "27 Dec 2027"
 */
export const formatDate = (date) =>
  new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date));
