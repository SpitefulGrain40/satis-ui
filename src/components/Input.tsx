import { useId, type InputHTMLAttributes } from "react";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export function Input({ label, error, className, id, ...rest }: InputProps) {
  const auto = useId();
  const inputId = id ?? auto;
  const cls = ["satis-field", error ? "satis-field--error" : "", className].filter(Boolean).join(" ");
  return (
    <div className={cls}>
      {label && (
        <label className="satis-field__label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className="satis-field__input"
        aria-invalid={error ? true : undefined}
        {...rest}
      />
      {error && <div className="satis-field__error">{error}</div>}
    </div>
  );
}
