// Icons in this folder are adapted from https://lucide-animated.com.
// They take `controls` from useAnimation() instead of handling hover
// themselves, so several copies of an icon can play in sync.
const AnimatedIcon = ({ children }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export default AnimatedIcon;
