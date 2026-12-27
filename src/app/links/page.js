import Container from 'components/container';
import styles from 'src/styles/pages/Links.module.css';
import { Section } from 'components/section';
import logoFoundation from 'public/images/logo-foundation.png';
import logoInstagram from 'public/images/logo-instagram.png';
import logoYouTube from 'public/images/logo-youtube.png';
import logoFilterGrade from 'public/images/logo-fg.png';
import logoTwitter from 'public/images/logo-twitter.png';
import LinkBox from 'components/link-box/LinkBox';
import { createMetadata } from 'utils/createMetadata';

export const metadata = createMetadata({
  title: 'Links - Artem Matiushenko',
  description:
    'Useful social media links (instagram, twitter, youtube, tiktok), nft, lightroom presets and other resourses by Artem Matiushenko',
  keywords:
    'Artem Matiushenko, artemko, Ukraine, photographer, portfolio, артем матюшенко, nft, links, social media, presets',
  path: '/links',
});

const links = [
  {
    img: logoFoundation,
    title: 'Foundation | NFT',
    desc: 'Emotions collection',
    url: 'https://foundation.app/collection/em',
  },
  {
    img: logoInstagram,
    title: 'Instagram | @_artemko',
    desc: 'https://www.instagram.com/_artemko',
    url: 'https://www.instagram.com/_artemko',
  },
  {
    img: logoYouTube,
    title: 'YouTube channel',
    desc: 'https://www.youtube.com/channel/UC0m6XuM0ZWwCA_mFeD2zSKA',
    url: 'https://www.youtube.com/channel/UC0m6XuM0ZWwCA_mFeD2zSKA',
  },
  {
    img: logoTwitter,
    title: 'Twitter | @_artemko',
    desc: 'https://www.twitter.com/_artemko',
    url: 'https://www.twitter.com/_artemko',
  },
  {
    img: logoFilterGrade,
    title: 'Lightroom presets',
    desc: '54 presets for PC & Mobile',
    url: 'https://filtergrade.com/product/mega-pack-2020-54-presets-by-artem-matiushenko-_artemko-mobile-pc-presets/',
  },
];

const Links = () => {
  return (
    <Section className={styles.section}>
      <Container>
        <div className={styles.grid}>
          {links.map(({ title, desc, url, img }) => {
            return (
              <LinkBox
                key={title}
                img={img}
                title={title}
                desc={desc}
                url={url}
              />
            );
          })}
        </div>
      </Container>
    </Section>
  );
};

export default Links;
