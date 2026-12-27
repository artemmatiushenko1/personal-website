import { getFirestoreRecords } from 'lib/api';
import { sortByDate } from 'src/utils';
import { createMetadata } from 'utils/createMetadata';
import PortfolioGallery from './PortfolioGallery';

const currentYear = new Date().getFullYear();

export const metadata = createMetadata({
  title: 'Portfolio - Artem Matiushenko',
  description: `Gallery of photo artworks created during 2018 and ${currentYear} years by Artem Matiushenko`,
  keywords:
    'Artem Matiushenko, artemko, Ukraine, photographer, portfolio, артем матюшенко, artworks, photo, photography, gallery',
  path: '/portfolio',
});

const Portfolio = async () => {
  const artworks = await getFirestoreRecords('artworks');

  return <PortfolioGallery artworks={sortByDate(artworks)} />;
};

export default Portfolio;
