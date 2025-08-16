import LinkButton from '../../ui/LinkButton';
import { Link } from 'react-router-dom';

function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center text-center px-4 py-10">
      
      {/* Empty Icon / Emoji */}
      <div className="text-7xl mb-4 animate-bounce">🍕</div>

      {/* Message */}
      <h2 className="text-2xl font-bold text-stone-700 mb-2">
        Your cart is empty!
      </h2>
      <p className="text-stone-500 mb-6">
        Looks like you haven’t added any pizzas yet.  
        Start exploring our menu and pick your favorites.
      </p>

      {/* Buttons */}
      <Link
        to="/menu"
        className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-full font-semibold shadow hover:scale-105 transition-transform duration-200"
      >
        🍽 Browse Menu
      </Link>

      <div className="mt-4">
        <LinkButton to="/menu">&larr; Back to menu</LinkButton>
      </div>
    </div>
  );
}

export default EmptyCart;
