// The gift page is in English unless its address ends with ?lang=uk
const en = {
  lang: 'en',
  metaTitle: 'Gift certificate - Artem Matiushenko',
  metaDescription:
    'A gift certificate for a photo session with Artem Matiushenko',
  title: (recipient) => `A gift for ${recipient}`,
  valid: 'Message me on Instagram to pick a date',
  used: (date) => `This certificate was used on ${date}`,
  expired: (date) => `This certificate expired on ${date}`,
  includedTitle: 'What’s included',
  included: ['1-hour outdoor session', 'Up to 30 edited photos, ready within 14 days'],
  note: 'We’ll pick another date if the weather is bad',
  book: 'Book your session',
  save: 'Save as PDF',
  notFoundTitle: 'Certificate not found',
  notFoundDescription:
    'Check the code in the link, or scan the QR code on the ticket again',
  ticket: {
    kind: 'Gift certificate',
    recipient: 'For',
    validUntil: 'Valid until',
    role: 'Photographer',
    author: 'Artem Matiushenko',
    photoAlt: 'Artem taking a photo in a field at sunset',
    qrLabel: 'QR code that opens this certificate',
    sessions: {},
  },
};

const uk = {
  lang: 'uk',
  metaTitle: 'Подарунковий сертифікат - Артем Матюшенко',
  metaDescription: 'Подарунковий сертифікат на фотосесію з Артемом Матюшенком',
  // Without the name, because it would have to be declined
  title: () => 'Ваш подарунок',
  valid: 'Напишіть мені в Instagram, щоб обрати дату',
  used: (date) => `Цей сертифікат використано ${date}`,
  expired: (date) => `Термін дії сертифіката закінчився ${date}`,
  includedTitle: 'Що входить',
  included: ['Годинна фотосесія надворі', 'До 30 оброблених фото протягом 14 днів'],
  note: 'Якщо погода буде погана, оберемо іншу дату',
  book: 'Забронювати',
  save: 'Зберегти PDF',
  notFoundTitle: 'Сертифікат не знайдено',
  notFoundDescription:
    'Перевірте код у посиланні або ще раз відскануйте QR-код на сертифікаті',
  ticket: {
    kind: 'Подарунковий сертифікат',
    recipient: 'Ім’я',
    validUntil: 'Дійсний до',
    role: 'Фотограф',
    author: 'Артем Матюшенко',
    photoAlt: 'Артем фотографує в полі на заході сонця',
    qrLabel: 'QR-код, що відкриває цей сертифікат',
    // Names as they are written in Firestore. Others are shown untranslated
    sessions: { 'One photo session': 'Одна фотосесія' },
  },
};

/**
 * @param lang - value of the `lang` query param
 */
export const getGiftTranslations = (lang) => (lang === 'uk' ? uk : en);
