import { motion } from 'framer-motion';
import '../styles/FormField.css';

/**
 * Label + control + optional hint + inline error, wired together for
 * assistive tech. The control is supplied as a render function that
 * receives the ARIA props it must spread, so every field gets
 * consistent `aria-invalid` / `aria-describedby` handling.
 *
 * @param {{ id: string, label: string, icon?: string, error?: string, hint?: string,
 *           children: (ariaProps: object) => JSX.Element }} props
 */
const FormField = ({ id, label, icon, error, hint, children }) => {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`form-field${error ? ' form-field--invalid' : ''}`}>
      <label htmlFor={id} className="form-field__label">
        {icon && <span className="form-field__icon" aria-hidden="true">{icon}</span>}
        {label} <span aria-hidden="true" className="form-field__required">*</span>
      </label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy, 'aria-required': true })}
      {hint && (
        <p id={hintId} className="form-field__hint">
          {hint}
        </p>
      )}
      {error && (
        // Keyed by message so the slide-in replays when the error text changes.
        <motion.p
          key={error}
          id={errorId}
          className="form-field__error"
          role="alert"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {error}
        </motion.p>
      )}
    </div>
  );
};

export default FormField;
