import Container from 'components/container';
import styles from 'src/styles/pages/Links.module.css';
import { Section } from 'components/section';
import {
  InstagramIcon,
  SlidersIcon,
  TwitterIcon,
  YouTubeIcon,
} from 'components/animated-icons';
import { PageHeader } from 'components/page-header';
import LinkBox from 'components/link-box/LinkBox';
import { createMetadata } from 'utils/createMetadata';

export const metadata = createMetadata({
  title: 'Links - Artem Matiushenko',
  description:
    'Useful social media links (instagram, twitter, youtube, tiktok), lightroom presets and other resources by Artem Matiushenko',
  keywords:
    'Artem Matiushenko, artemko, Ukraine, photographer, portfolio, артем матюшенко, links, social media, presets',
  path: '/links',
});

// Brand colors, darkened where needed so white 12px text stays readable (4.5:1)
const links = [
  {
    Icon: InstagramIcon,
    color: '#d62976',
    title: 'Instagram | @_artemko',
    desc: 'https://www.instagram.com/_artemko',
    url: 'https://www.instagram.com/_artemko',
  },
  {
    Icon: YouTubeIcon,
    color: '#e60000',
    title: 'YouTube channel',
    desc: 'https://www.youtube.com/channel/UC0m6XuM0ZWwCA_mFeD2zSKA',
    url: 'https://www.youtube.com/channel/UC0m6XuM0ZWwCA_mFeD2zSKA',
  },
  {
    Icon: TwitterIcon,
    color: '#1a78b8',
    title: 'Twitter | @_artemko',
    desc: 'https://www.twitter.com/_artemko',
    url: 'https://www.twitter.com/_artemko',
  },
  {
    Icon: SlidersIcon,
    color: '#001e36',
    title: 'Lightroom presets',
    desc: '54 presets for PC & Mobile',
    url: 'https://filtergrade.com/product/mega-pack-2020-54-presets-by-artem-matiushenko-_artemko-mobile-pc-presets/',
  },
];

const Links = () => {
  return (
    <Section className={styles.section}>
      <Container className={styles.container}>
        <PageHeader
          title="Links"
          description="Social media and Lightroom presets"
        />
        <div className={styles.grid}>
          {links.map(({ title, desc, url, Icon, color }) => {
            return (
              <LinkBox
                key={title}
                Icon={Icon}
                color={color}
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
