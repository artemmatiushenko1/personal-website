import { notFound } from 'next/navigation';
import styles from 'src/styles/pages/Nft.module.css';
import { Section } from 'components/section';
import Container from 'components/container';
import { NftCard } from 'components/nft-card';
import { getFirestoreRecords } from 'lib/api';
import { createMetadata } from 'utils/createMetadata';

export const metadata = createMetadata({
  title: 'NFT - Artem Matiushenko',
  description:
    "List of sold and available photography NFT's created by Artem Matiushenko",
  keywords:
    'Artem Matiushenko, artemko, Ukraine, photographer, portfolio, артем матюшенко, nft, links, foundation, artemko.eth',
  path: '/nft',
});

const Nft = async () => {
  // The page is hidden for now
  notFound();

  const nfts = await getFirestoreRecords('nfts');

  return (
    <Section className={styles.section}>
      <Container className={styles.container}>
        {nfts.map(
          ({
            title,
            description,
            imgUrl,
            price,
            sold,
            edition,
            platform,
            url,
          }) => {
            return (
              <NftCard
                key={title}
                title={title}
                description={description}
                imgUrl={imgUrl}
                price={price}
                sold={sold}
                edition={edition}
                platform={platform}
                url={url}
              />
            );
          }
        )}
      </Container>
    </Section>
  );
};

export default Nft;
