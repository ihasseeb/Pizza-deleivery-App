// src/features/order/OrderItem.jsx
import { formatCurrency } from "../../utils/helpers";

function OrderItem({ item, isLoadingIngredients, ingredients }) {
  const { quantity, name, totalPrice } = item;

  return (
    <li className="px-4 py-3 flex flex-col gap-1 hover:bg-stone-50 transition-colors">
      {/* Top row: name + price */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="inline-block rounded-full bg-yellow-100 text-yellow-800 px-2 py-0.5 text-xs font-semibold">
            {quantity}×
          </span>
          <p className="font-medium text-stone-800">{name}</p>
        </div>
        <p className="text-sm font-bold text-stone-900">
          {formatCurrency(totalPrice)}
        </p>
      </div>

      {/* Ingredients row */}
      <p className="text-xs text-stone-500 italic">
        {isLoadingIngredients ? (
          <span className="animate-pulse text-stone-400">Loading...</span>
        ) : ingredients.length > 0 ? (
          ingredients.join(", ")
        ) : (
          "No extra ingredients"
        )}
      </p>
    </li>
  );
}

export default OrderItem;
