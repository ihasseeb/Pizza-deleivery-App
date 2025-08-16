import { useDispatch } from 'react-redux';
import { decreaseItemQuantity, increaseItemQuantity } from './cartSlice';

function UpdateItemQuantity({ pizzaId, currentQuantity }) {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center gap-3 bg-stone-100 rounded-full px-3 py-1 shadow-sm">
      {/* Minus Button */}
      <button
        onClick={() => dispatch(decreaseItemQuantity(pizzaId))}
        className="w-8 h-8 flex items-center justify-center bg-red-500 text-white rounded-full font-bold text-lg hover:bg-red-600 transition-colors duration-200"
      >
        −
      </button>

      {/* Quantity */}
      <span className="text-base font-semibold text-stone-700 min-w-[20px] text-center">
        {currentQuantity}
      </span>

      {/* Plus Button */}
      <button
        onClick={() => dispatch(increaseItemQuantity(pizzaId))}
        className="w-8 h-8 flex items-center justify-center bg-green-500 text-white rounded-full font-bold text-lg hover:bg-green-600 transition-colors duration-200"
      >
        +
      </button>
    </div>
  );
}

export default UpdateItemQuantity;
