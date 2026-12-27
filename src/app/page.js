import { Intro } from 'components/intro';
import { About } from 'components/about';
import { createMetadata } from 'utils/createMetadata';

export const metadata = createMetadata({
  title: 'Artem Matiushenko | Art Photographer',
  socialTitle: 'Artem Matiushenko',
  description:
    "Artem Matiushenko - art photographer from Ukraine also known as artemko. Photographer's portfolio 🌻",
  keywords:
    'Artem Matiushenko, artemko, Ukraine, photographer, portfolio, artist, артем матюшенко, photo',
  path: '/',
});

const Home = () => {
  return (
    <>
      <Intro />
      <About />
    </>
  );
};

export default Home;
