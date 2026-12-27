import { encode } from 'uqr';

const QrCode = ({ value, label }) => {
  const { data, size } = encode(value, { ecc: 'M', border: 0 });
  const path = data
    .flatMap((row, y) => row.map((dark, x) => dark && `M${x} ${y}h1v1h-1z`))
    .filter(Boolean)
    .join('');

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={label}
    >
      <path d={path} />
    </svg>
  );
};

export default QrCode;
