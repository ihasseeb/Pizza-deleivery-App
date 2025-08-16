// src/ui/LinkButton.jsx
import { Link, useNavigate } from 'react-router-dom';

function LinkButton({ children, to, className = '' }) {
  const navigate = useNavigate();

  const baseStyles =
    'inline-block text-sm font-medium text-blue-500 hover:text-blue-600 hover:underline transition-colors duration-200';

  if (to === '-1') {
    return (
      <button
        type="button"
        className={`${baseStyles} ${className}`}
        onClick={() => navigate(-1)}
      >
        {children}
      </button>
    );
  }

  return (
    <Link to={to} className={`${baseStyles} ${className}`}>
      {children}
    </Link>
  );
}

export default LinkButton;
