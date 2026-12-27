'use client';

import { RoundedButton } from 'components/rounded-button';
import styles from 'styles/pages/Gift.module.css';

const SavePdfButton = ({ children }) => (
  <RoundedButton
    type="button"
    className={styles.secondaryButton}
    onClick={() => window.print()}
  >
    {children}
  </RoundedButton>
);

export default SavePdfButton;
