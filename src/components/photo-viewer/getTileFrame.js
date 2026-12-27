export const RESTING_FRAME = {
  transform: 'translate(0px, 0px) scale(1)',
  clipPath: 'inset(0px 0px)',
};

/**
 * The keyframe that lays the open photo exactly over its tile in the grid,
 * cropped the way the tile crops it.
 */
export const getTileFrame = (image, tile) => {
  const { offsetWidth: width, offsetHeight: height } = image;
  // The parent never moves, unlike the image that may be mid-animation
  const stage = image.parentElement.getBoundingClientRect();
  const target = tile.getBoundingClientRect();
  const isCropped =
    getComputedStyle(tile.querySelector('img')).objectFit === 'cover';

  const ratios = [target.width / width, target.height / height];
  const scale = isCropped ? Math.max(...ratios) : Math.min(...ratios);

  const x = target.left + target.width / 2 - (stage.left + stage.width / 2);
  const y = target.top + target.height / 2 - (stage.top + stage.height / 2);
  const cropX = isCropped ? (width - target.width / scale) / 2 : 0;
  const cropY = isCropped ? (height - target.height / scale) / 2 : 0;

  return {
    transform: `translate(${x}px, ${y}px) scale(${scale})`,
    clipPath: `inset(${cropY}px ${cropX}px)`,
  };
};
