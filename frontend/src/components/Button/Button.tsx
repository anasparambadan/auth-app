import './Button.css'

interface ButtonProps {
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  children?: React.ReactNode;
}

const Button = ({
  children,
  onClick,
  type = "button",
  disabled = false,
}: ButtonProps) => {


  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="auth-button"
    >
      {children}
    </button>
  )
}

export default Button