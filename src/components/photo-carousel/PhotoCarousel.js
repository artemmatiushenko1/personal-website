import styles from './PhotoCarousel.module.css';

// Files live in public/images/carousel as {name}-400.webp and {name}-800.webp,
// cropped to 3:4. The first photo is at the top of the wheel, the rest follow
// clockwise. Any number works from about 16 up to 18, before cards overlap.
const photos = [
  { name: 'rabbit-mask', alt: 'Person in a paper rabbit mask and yellow raincoat among wildflowers' },
  { name: 'green-leaves', alt: 'Smiling man lying on a pillow under large green leaves' },
  { name: 'tulips', alt: 'Hand with tulips growing out of a plaid sleeve' },
  { name: 'burning-houses', alt: 'Man holding a tiny house while cardboard houses burn around him' },
  { name: 'christmas-mug', alt: 'Star cookies flying above a red Christmas mug' },
  { name: 'autumn-couple', alt: 'Couple hugging in front of a wall of autumn leaves' },
  { name: 'night-lights', alt: 'Person standing in a glowing circle under a night sky' },
  { name: 'blackberry', alt: 'Close-up of a blackberry in an open mouth' },
  { name: 'light-path', alt: 'Figure at the end of a glowing path in a night forest' },
  { name: 'sunset-field', alt: 'Woman in an embroidered dress in a field at sunset' },
  { name: 'gingerbread', alt: 'Gingerbread cookies on a wooden table' },
  { name: 'power-plug', alt: 'Man with a power socket in his back sitting beside a giant plug' },
  { name: 'rhino-run', alt: 'Person in a paper rhino mask leaping across a sunlit meadow' },
  { name: 'sunflowers', alt: 'Laughing person in a straw hat in a sunflower field' },
  { name: 'ghost', alt: 'Person dressed as a ghost in a corn field' },
  { name: 'pumpkins', alt: 'Person sleeping on autumn leaves among pumpkins' },
  { name: 'carrots', alt: 'Surprised face surrounded by carrots' },
];

// Cards this close to the top of the wheel can be on screen at first paint.
// The rest load right after them, so they are ready before they spin into view.
const VISIBLE_EACH_SIDE = 4;

const PhotoCarousel = () => {
  return (
    <div className={styles.carousel}>
      <ul className={styles.wheel} style={{ '--card-count': photos.length }}>
        {photos.map(({ name, alt }, index) => {
          const distance = Math.min(index, photos.length - index);

          return (
            <li key={name} className={styles.card} style={{ '--index': index }}>
              <img
                // Matches --card-width in the CSS module
                sizes="min(27svh, max(17vw, 200px))"
                srcSet={`/images/carousel/${name}-400.webp 400w, /images/carousel/${name}-800.webp 800w`}
                src={`/images/carousel/${name}-800.webp`}
                alt={alt}
                width={800}
                height={1067}
                fetchPriority={distance <= VISIBLE_EACH_SIDE ? 'auto' : 'low'}
                draggable={false}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default PhotoCarousel;
