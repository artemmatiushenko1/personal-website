import { cx } from 'utils/cx';
import { IconButton } from 'components/icon-button';
import {
  InstagramIcon,
  TikTokIcon,
  TwitterIcon,
  YouTubeIcon,
} from 'components/animated-icons';
import styles from './Socials.module.css';

const LINKS = [
  {
    name: 'Twitter',
    link: 'https://twitter.com/_artemko',
    Icon: TwitterIcon,
  },
  {
    name: 'Instagram',
    link: 'https://www.instagram.com/_artemko/',
    Icon: InstagramIcon,
  },
  {
    name: 'TikTok',
    link: 'https://www.tiktok.com/@_artemko',
    Icon: TikTokIcon,
  },
  {
    name: 'YouTube',
    link: 'https://www.youtube.com/channel/UC0m6XuM0ZWwCA_mFeD2zSKA',
    Icon: YouTubeIcon,
  },
];

const Socials = ({ hidden }) => {
  return (
    <div className={cx(styles.wrapper, hidden && styles.hidden)}>
      {LINKS.map(({ Icon, link, name }) => (
        <IconButton href={link} Icon={Icon} key={name} title={name} />
      ))}
    </div>
  );
};

export default Socials;
