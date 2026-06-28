import "./AuthLayout.css";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div className="auth-layout">
      <div className="auth-layout__left">
        <div className="auth-layout__branding">
          <h1>Auth App</h1>
          <p>
            Secure authentication system built with React, Node.js and MongoDB.
          </p>
        </div>
      </div>

      <div className="auth-layout__right">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;