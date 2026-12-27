import styles from '../template.module.css';

// Fades between the library and the albums, while the tab bar stays in place
const PortfolioTemplate = ({ children }) => (
  <div className={styles.fade}>{children}</div>
);

export default PortfolioTemplate;
