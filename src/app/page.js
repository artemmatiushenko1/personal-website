import { Intro } from 'components/intro';
import { About } from 'components/about';
import { createMetadata } from 'utils/createMetadata';
import { getAge } from 'utils/getAge';

// Rebuilds the page once a day, so the age stays right after a birthday
export const revalidate = 86400;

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
  // Worked out here on the server, so the birth date never reaches the browser
  const age = getAge(process.env.BIRTHDAY_DATE);

  return (
    <>
      <Intro />
      <About age={age} />
    </>
  );
};

export default Home;
