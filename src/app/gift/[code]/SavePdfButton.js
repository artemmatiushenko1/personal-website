'use client';

import { RoundedButton } from 'components/rounded-button';
import styles from 'styles/pages/Gift.module.css';

const SavePdfButton = () => (
  <RoundedButton
    type="button"
    className={styles.secondaryButton}
    onClick={() => window.print()}
  >
    Save as PDF
  </RoundedButton>
);

export default SavePdfButton;
