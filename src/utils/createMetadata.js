const SITE_NAME = 'Artem Matiushenko';
const PREVIEW_IMAGE = '/website-preview.jpg';

/**
 * Builds the full metadata of a page. Next.js merges metadata shallowly, so
 * a page has to define the whole `openGraph` and `twitter` objects itself.
 */
export const createMetadata = ({
  title,
  socialTitle = title,
  description,
  keywords,
  path,
  image = PREVIEW_IMAGE,
}) => ({
  title,
  description,
  keywords,
  alternates: { canonical: path },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: socialTitle,
    description,
    images: image,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@_artemko',
    creator: '@_artemko',
    title: socialTitle,
    description,
    images: image,
  },
  other: { 'twitter:url': `https://www.artem-matiushenko.com${path}` },
});
