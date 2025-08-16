import { useSelector } from 'react-redux';
import { formatCurrency } from '../../utils/helpers';
import DeleteItem from './DeleteItem';
import UpdateItemQuantity from './UpdateItemQuantity';
import { getCurrentQuantityById } from './cartSlice';

function CartItem({ item }) {
  const { pizzaId, name, quantity, totalPrice } = item;

  const currentQuantity = useSelector(getCurrentQuantityById(pizzaId));

  return (
    <li className="bg-white/70 backdrop-blur-md border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 p-4 mb-3">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        
        {/* Pizza Name & Quantity */}
        <p className="text-lg font-semibold text-gray-800">
          <span className="text-pink-500">{quantity}×</span> {name}
        </p>

        {/* Price + Actions */}
        <div className="flex items-center justify-between sm:gap-6 gap-3">
          <p className="text-lg font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            {formatCurrency(totalPrice)}
          </p>

          <UpdateItemQuantity
            pizzaId={pizzaId}
            currentQuantity={currentQuantity}
          />

          <DeleteItem pizzaId={pizzaId} />
        </div>
      </div>
    </li>
  );
}

export default CartItem;
