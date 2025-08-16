// src/ui/Header.jsx
import { Link } from 'react-router-dom';
import SearchOrder from '../features/order/SearchOrder';
import Username from '../features/user/Username';

function Header() {
  return (
    <header className="flex flex-col gap-3 border-b border-stone-200 bg-yellow-400 px-4 py-3 uppercase sm:flex-row sm:items-center sm:justify-between sm:px-6">
      {/* Brand / Logo */}
      <Link
        to="/"
        className="tracking-widest font-bold text-lg sm:text-xl text-stone-800 hover:text-stone-900 transition-colors duration-200"
      >
        Golden Slice Co. 🍕
      </Link>

      {/* Search & Username */}
      <div className="flex items-center gap-4">
        <SearchOrder />
        <Username />
      </div>
    </header>
  );
}

export default Header;
