const FORMATS = {
  en: { locale: 'en-GB', month: 'short' },
  uk: { locale: 'uk-UA', month: 'long' },
};

/**
 * @param date - date string in YYYY-MM-DD format
 * @param lang - "en" or "uk"
 * @returns the date as text, for example "27 Dec 2027" or "27 грудня 2027"
 */
export const formatDate = (date, lang = 'en') => {
  const { locale, month } = FORMATS[lang];

  return (
    new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month,
      year: 'numeric',
      timeZone: 'UTC',
    })
      .format(new Date(date))
      // Ukrainian dates end with "р.", short for "year"
      .replace(/\s*р\.$/, '')
  );
};
