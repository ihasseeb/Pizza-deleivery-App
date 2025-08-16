// src/ui/Button.jsx
import { Link } from 'react-router-dom';

function Button({
  children,
  disabled = false,
  to,
  type = 'primary', // style type
  htmlType = 'submit', // real HTML type, default is 'submit' for forms
  onClick
}) {
  const base =
    'inline-block text-sm rounded-full font-semibold uppercase tracking-wide transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed';

  const styles = {
    primary: `${base} bg-yellow-400 text-stone-800 hover:bg-yellow-300 focus:ring-yellow-300 px-4 py-3 md:px-6 md:py-4`,
    small: `${base} bg-yellow-400 text-stone-800 hover:bg-yellow-300 focus:ring-yellow-300 px-4 py-2 md:px-5 md:py-2.5 text-xs`,
    round: `${base} bg-yellow-400 text-stone-800 hover:bg-yellow-300 focus:ring-yellow-300 px-2.5 py-1 md:px-3.5 md:py-2 text-sm`,
    secondary: `${base} border-2 border-stone-300 text-stone-400 hover:bg-stone-300 hover:text-stone-800 focus:ring-stone-200 px-4 py-2.5 md:px-6 md:py-3.5`,
  };

  if (to) {
    return (
      <Link to={to} className={styles[type]}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={htmlType} // ✅ submit by default unless overridden
      onClick={onClick}
      disabled={disabled}
      className={styles[type]}
    >
      {children}
    </button>
  );
}

export default Button;
