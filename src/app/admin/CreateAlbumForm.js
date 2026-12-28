'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { RoundedButton } from 'components/rounded-button';
import { createAlbum } from './actions';
import styles from './Admin.module.css';

const CreateAlbumForm = () => {
  const router = useRouter();
  const [error, setError] = useState(null);
  const [isPending, startTransition] = useTransition();

  const onSubmit = (e) => {
    e.preventDefault();
    const name = new FormData(e.currentTarget).get('name');

    startTransition(async () => {
      const result = await createAlbum(name);
      if (result.error) {
        setError(result.error);
        return;
      }
      router.push(`/admin/${result.slug}`);
    });
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <input
        name="name"
        className={styles.input}
        placeholder="New album name"
        aria-label="New album name"
        autoComplete="off"
        required
      />
      <RoundedButton type="submit" disabled={isPending}>
        {isPending ? 'Creating…' : 'Create album'}
      </RoundedButton>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </form>
  );
};

export default CreateAlbumForm;
