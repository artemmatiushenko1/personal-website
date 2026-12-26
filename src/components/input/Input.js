import styles from './Input.module.css';

const Input = ({
  value = '',
  onChange,
  onBlur,
  placeholder,
  name,
  type = 'text',
  id,
  error,
  helperText,
  label,
  isTextArea = false,
}) => {
  return (
    <div>
      <div className={styles.labelsWrapper}>
        <label className={styles.label} htmlFor={id}>
          {label}
        </label>
        {error && (
          <label className={styles.helperText} htmlFor={id}>
            {helperText}
          </label>
        )}
      </div>
      {isTextArea ? (
        <textarea
          className={styles.textArea}
          id={id}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
        />
      ) : (
        <input
          className={styles.input}
          id={id}
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
        />
      )}
    </div>
  );
};

export default Input;
