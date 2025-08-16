import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getTotalCartPrice, getTotalCartQuantity } from './cartSlice';
import { formatCurrency } from '../../utils/helpers';

function CartOverview() {
  const totalCartQuantity = useSelector(getTotalCartQuantity);
  const totalCartPrice = useSelector(getTotalCartPrice);

  if (!totalCartQuantity) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 flex items-center justify-between w-[90%] sm:w-[80%] md:w-[60%] bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 text-white px-5 py-3 rounded-full shadow-lg z-50">
      
      {/* Cart Info */}
      <p className="flex items-center gap-4 font-semibold text-base sm:text-lg">
        <span className="bg-white text-red-500 px-3 py-1 rounded-full shadow">
          {totalCartQuantity} 🍕
        </span>
        <span>{formatCurrency(totalCartPrice)}</span>
      </p>

      {/* Button */}
      <Link 
        to="/cart"
        className="bg-white text-red-500 px-5 py-2 rounded-full font-bold shadow hover:bg-gray-100 transition-all duration-200"
      >
        View Cart →
      </Link>
    </div>
  );
}

export default CartOverview;
