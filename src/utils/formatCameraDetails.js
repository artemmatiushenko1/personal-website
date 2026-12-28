// Half a second and longer reads as "0.5s", anything shorter as "1/200s"
const formatExposureTime = (seconds) =>
  seconds >= 0.5
    ? `${Number(seconds.toFixed(1))}s`
    : `1/${Math.round(1 / seconds)}s`;

/**
 * @returns the gear and the settings as two lines of text, for example
 * "Canon EOS R6 · RF50mm F1.8 STM" and "f/1.8 · 1/200s · ISO 100"
 */
export const formatCameraDetails = ({
  camera,
  lens,
  aperture,
  exposureTime,
  iso,
}) =>
  [
    [camera, lens],
    [
      aperture && `f/${Number(aperture.toFixed(1))}`,
      exposureTime && formatExposureTime(exposureTime),
      iso && `ISO ${iso}`,
    ],
  ]
    .map((line) => line.filter(Boolean).join(' · '))
    .filter(Boolean);
