import "./Input.css";

interface InputProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;

  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  onBlur: React.FocusEventHandler<HTMLInputElement>;

  error?: string;
  touched?: boolean;
}

const Input = ({
  label,
  name,
  type = "text",
  placeholder,

  value,
  onChange,
  onBlur,

  error,
  touched,
}: InputProps) => {
  return (
    <div className="input-wrapper">

      <label htmlFor={name} className="input-label">
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`input-field ${error && touched ? "input-error" : ""}`}
      />

      {error && touched && (
        <p className="input-error-text">{error}</p>
      )}

    </div>
  );
};

export default Input;