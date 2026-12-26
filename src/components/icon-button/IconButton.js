import styles from './IconButton.module.css';

const IconButton = ({ icon, href, title }) => {
  return (
    <a className={styles.button} href={href} target="_blank" title={title}>
      {icon}
    </a>
  );
};

export default IconButton;
