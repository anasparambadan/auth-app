import "./AuthCard.css";

interface AuthCardProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

const AuthCard = ({
  children,
  title,
  subtitle
}: AuthCardProps) => {

  return (
    <div className="auth-card">

      <div className="auth-card__header">
        <h2>{title}</h2>

        {subtitle && (
          <p>{subtitle}</p>
        )}

      </div>


      <div className="auth-card__body">
        {children}
      </div>

    </div>
  );
};


export default AuthCard;