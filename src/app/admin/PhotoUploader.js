'use client';

import { useEffect, useRef, useState } from 'react';
import { RoundedButton } from 'components/rounded-button';
import { cx } from 'utils/cx';
import { addPhoto } from './actions';
import styles from './Admin.module.css';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// The file name without its extension
const getTitle = (fileName) => fileName.replace(/\.[^.]+$/, '');

// en-CA formats as YYYY-MM-DD, which date inputs need
const getDate = (file) =>
  new Date(file.lastModified).toLocaleDateString('en-CA');

const PhotoUploader = ({ slug, canUpload }) => {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const previewsRef = useRef(new Set());

  useEffect(() => {
    const previews = previewsRef.current;
    return () => previews.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const addFiles = (fileList) => {
    const files = [...fileList];
    const accepted = files.filter(({ type }) => ACCEPTED_TYPES.includes(type));
    const skipped = files.length - accepted.length;
    setMessage(
      skipped > 0
        ? `Skipped ${skipped} ${skipped === 1 ? 'file' : 'files'}: only JPG, PNG and WebP work`
        : null
    );

    const newItems = accepted.map((file) => {
      const preview = URL.createObjectURL(file);
      previewsRef.current.add(preview);

      return {
        preview,
        file,
        name: getTitle(file.name),
        date: getDate(file),
        status: null,
      };
    });
    setItems((current) => [...current, ...newItems]);
  };

  const updateItem = (preview, change) =>
    setItems((current) =>
      current.map((item) =>
        item.preview === preview ? { ...item, ...change } : item
      )
    );

  const removeItem = (preview) => {
    URL.revokeObjectURL(preview);
    previewsRef.current.delete(preview);
    setItems((current) => current.filter((item) => item.preview !== preview));
  };

  // One by one, so they keep their order in the album. Photos that fail stay
  // in the list, ready to be tried again.
  const onSubmit = async (e) => {
    e.preventDefault();
    setIsUploading(true);

    for (const { preview, file, name, date } of items) {
      updateItem(preview, { status: 'Uploading…', isFailed: false });
      const formData = new FormData();
      formData.append('file', file);
      formData.append('name', name);
      formData.append('date', date);

      const result = await addPhoto(slug, formData).catch(() => ({
        error: 'The upload failed. Is the development server running?',
      }));
      if (result.error) {
        updateItem(preview, { status: result.error, isFailed: true });
      } else {
        removeItem(preview);
      }
    }

    setIsUploading(false);
  };

  if (!canUpload) {
    return (
      <p className={styles.notice}>
        To upload photos, add <code>IMAGEKIT_PRIVATE_KEY</code> to the{' '}
        <code>.env</code> file. You can find it in the ImageKit dashboard, under
        Developer options → API keys.
      </p>
    );
  }

  return (
    <form className={styles.uploader} onSubmit={onSubmit}>
      <label
        className={cx(styles.dropArea, isDragging && styles.dragging)}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (!isUploading) {
            addFiles(e.dataTransfer.files);
          }
        }}
      >
        <input
          type="file"
          accept={ACCEPTED_TYPES.join(',')}
          multiple
          disabled={isUploading}
          onChange={(e) => {
            addFiles(e.currentTarget.files);
            // Lets the same file be chosen again
            e.currentTarget.value = '';
          }}
        />
        Drop photos here, or click to choose
      </label>
      {message && (
        <p className={styles.error} role="alert">
          {message}
        </p>
      )}

      {items.length > 0 && (
        <>
          <ul className={styles.queue}>
            {items.map(({ preview, name, date, status, isFailed }) => (
              <li key={preview}>
                <img src={preview} alt="" />
                <input
                  className={styles.input}
                  value={name}
                  placeholder="Title"
                  aria-label="Title"
                  required
                  disabled={isUploading}
                  onChange={(e) =>
                    updateItem(preview, { name: e.target.value })
                  }
                />
                <input
                  type="date"
                  className={styles.input}
                  value={date}
                  aria-label="Date"
                  required
                  disabled={isUploading}
                  onChange={(e) =>
                    updateItem(preview, { date: e.target.value })
                  }
                />
                <button
                  type="button"
                  className={styles.textButton}
                  disabled={isUploading}
                  onClick={() => removeItem(preview)}
                >
                  Cancel
                </button>
                {status && (
                  <p
                    className={isFailed ? styles.error : styles.muted}
                    role="status"
                  >
                    {status}
                  </p>
                )}
              </li>
            ))}
          </ul>
          <RoundedButton type="submit" disabled={isUploading}>
            {isUploading
              ? 'Uploading…'
              : `Upload ${items.length} ${items.length === 1 ? 'photo' : 'photos'}`}
          </RoundedButton>
        </>
      )}
    </form>
  );
};

export default PhotoUploader;
