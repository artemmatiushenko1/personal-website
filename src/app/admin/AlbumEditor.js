'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { getThumbnailUrl } from 'utils/getThumbnailUrl';
import { formatDate } from 'utils/formatDate';
import {
  deleteAlbum,
  deletePhoto,
  removeFromAlbum,
  renameAlbum,
  setCover,
} from './actions';
import PhotoUploader from './PhotoUploader';
import styles from './Admin.module.css';

const AlbumEditor = ({ slug, name, coverId, photos, canUpload }) => {
  const router = useRouter();
  const [error, setError] = useState(null);
  const [isPending, startTransition] = useTransition();

  const run = (action, onDone) =>
    startTransition(async () => {
      const result = await action();
      setError(result.error ?? null);
      if (!result.error) {
        onDone?.();
      }
    });

  const onRename = (e) => {
    const input = e.currentTarget;
    const newName = input.value.trim();
    if (!newName) {
      input.value = name;
    } else if (newName !== name) {
      run(() => renameAlbum(slug, newName));
    }
  };

  const onDeleteAlbum = () => {
    if (
      window.confirm(`Delete the album “${name}”? Its photos stay in Library.`)
    ) {
      // Replaced, because the address of the album no longer works
      run(
        () => deleteAlbum(slug),
        () => router.replace('/admin')
      );
    }
  };

  const onDeletePhoto = (photo) => {
    if (
      window.confirm(
        `Delete “${photo.name}” from the whole portfolio? This cannot be undone, but the file stays in ImageKit.`
      )
    ) {
      run(() => deletePhoto(photo.id));
    }
  };

  return (
    <>
      <div className={styles.titleRow}>
        <input
          key={name}
          className={styles.title}
          defaultValue={name}
          aria-label="Album name"
          onBlur={onRename}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        />
        <button
          type="button"
          className={styles.textButton}
          data-danger
          disabled={isPending}
          onClick={onDeleteAlbum}
        >
          Delete album
        </button>
      </div>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <PhotoUploader slug={slug} canUpload={canUpload} />

      <ul className={styles.photos} aria-busy={isPending}>
        {photos.map((photo) => (
          <li key={photo.id}>
            <span className={styles.cover}>
              <img src={getThumbnailUrl(photo.imgUrl, 400)} alt="" />
              {photo.id === coverId && (
                <span className={styles.badge}>Cover</span>
              )}
            </span>
            <span className={styles.albumName}>{photo.name}</span>
            <span className={styles.muted}>{formatDate(photo.createdAt)}</span>
            <span className={styles.photoActions}>
              {photo.id !== coverId && (
                <button
                  type="button"
                  className={styles.textButton}
                  disabled={isPending}
                  onClick={() => run(() => setCover(slug, photo.id))}
                >
                  Use as cover
                </button>
              )}
              <button
                type="button"
                className={styles.textButton}
                disabled={isPending}
                onClick={() => run(() => removeFromAlbum(slug, photo.id))}
              >
                Remove
              </button>
              <button
                type="button"
                className={styles.textButton}
                data-danger
                disabled={isPending}
                onClick={() => onDeletePhoto(photo)}
              >
                Delete
              </button>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
};

export default AlbumEditor;
