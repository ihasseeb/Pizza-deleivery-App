import { useDispatch, useSelector } from 'react-redux';
import Button from '../../ui/Button';
import DeleteItem from '../cart/DeleteItem';
import UpdateItemQuantity from '../cart/UpdateItemQuantity';
import { formatCurrency } from '../../utils/helpers';
import { addItem, getCurrentQuantityById } from '../cart/cartSlice';

function MenuItem({ pizza }) {
  const dispatch = useDispatch();
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;

  const currentQuantity = useSelector(getCurrentQuantityById(id));
  const isInCart = currentQuantity > 0;

  function handleAddToCart() {
    dispatch(
      addItem({
        pizzaId: id,
        name,
        quantity: 1,
        unitPrice,
        totalPrice: unitPrice,
      })
    );
  }

  return (
    <li
      className={`flex gap-4 rounded-xl border border-stone-200 bg-white p-4 shadow-sm transition-all hover:shadow-md ${
        soldOut ? 'opacity-70 grayscale' : ''
      }`}
    >
      {/* Image */}
      <div className="flex-shrink-0">
        <img
          src={imageUrl}
          alt={name}
          className="h-24 w-24 rounded-lg object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Details */}
      <div className="flex grow flex-col">
        <p className="text-lg font-semibold text-stone-800">{name}</p>
        <p className="mt-1 text-sm italic text-stone-500">
          {ingredients.join(', ')}
        </p>

        {/* Price + Actions */}
        <div className="mt-auto flex items-center justify-between">
          {!soldOut ? (
            <p className="text-base font-bold text-amber-600">
              {formatCurrency(unitPrice)}
            </p>
          ) : (
            <p className="text-sm font-medium uppercase text-stone-500">
              Sold out
            </p>
          )}

          {isInCart && (
            <div className="flex items-center gap-3">
              <UpdateItemQuantity
                pizzaId={id}
                currentQuantity={currentQuantity}
              />
              <DeleteItem pizzaId={id} />
            </div>
          )}

          {!soldOut && !isInCart && (
            <Button
              type="small"
              className="bg-amber-500 text-white hover:bg-amber-600"
              onClick={handleAddToCart}
            >
              Add to cart
            </Button>
          )}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
