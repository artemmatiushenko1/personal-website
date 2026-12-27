'use client';

import Image from 'next/image';
import Container from 'components/container';
import { RoundedButton } from 'components/rounded-button';
import { Section } from 'components/section';
import styles from './About.module.css';
import ExploreIcon from 'public/icons/icon-compass.svg';
import portrait from 'public/images/portrait.jpg';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { easeOutExpo } from 'styles/animations/easings';
import { getAge } from 'utils/getAge';

const About = () => {
  const router = useRouter();

  const onExploreButtonClickHandler = () => {
    router.push('/portfolio');
  };

  const age = getAge(process.env.NEXT_PUBLIC_BIRTHDAY_DATE);

  return (
    <Section id="about" className={styles.section}>
      <Container className={styles.container}>
        <div className={styles.intro}>
          <motion.div
            className={styles.portrait}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            viewport={{ once: true, amount: 0.01 }}
          >
            <Image
              src={portrait}
              alt="Portrait of Artem Matiushenko"
              // Matches the column width in the CSS module
              sizes="(max-width: 700px) 100vw, (max-width: 1200px) 30vw, 360px"
              placeholder="blur"
            />
          </motion.div>
          <motion.p
            className={styles.text}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            viewport={{ once: true, amount: 0.01 }}
          >
            Hi, I am Artem Matiushenko or as most people know me - artemko,
            {` ${age} `} years old art photographer from a small village in
            Ukraine.
            <br />
            <br />
            For now, I have been doing photography for about 4 years and I am
            really enjoying that. Everything started with taking photos of
            flowers, insects, and food as usual. But when I was getting older my
            world vision was constantly updating. And it reflected on my art. I
            started to create different magical scenes and save the pictures of
            them using a camera.
            <br />
            <br />I create my artworks to bring some more positive and genuine
            emotions to the world and to show how beautiful it is. I try to share
            all my feelings, which I felt when I was creating a certain artwork
            with the audience. So, I want people to forget about all the bad
            things in their life and dive into my magic world.
            <br />
            <br />
            <span>Join me in this incredible journey!✨</span>
          </motion.p>
        </div>
        <motion.div
          className={styles.buttonBox}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: easeOutExpo }}
          viewport={{ once: true, amount: 0.01 }}
        >
          <RoundedButton
            className={styles.exploreButton}
            icon={<ExploreIcon />}
            onClick={onExploreButtonClickHandler}
          >
            explore portfolio
          </RoundedButton>
        </motion.div>
      </Container>
    </Section>
  );
};

export default About;
