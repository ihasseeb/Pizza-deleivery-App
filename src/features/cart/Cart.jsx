import LinkButton from '../../ui/LinkButton';
import Button from '../../ui/Button';
import CartItem from './CartItem';
import EmptyCart from './EmptyCart';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, getCart } from './cartSlice';

function Cart() {
  const username = useSelector((state) => state.user.username);
  const cart = useSelector(getCart);
  const dispatch = useDispatch();

  if (!cart.length) return <EmptyCart />;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <LinkButton to="/menu" className="text-sm hover:underline">
        &larr; Back to menu
      </LinkButton>

      <h2 className="mt-6 text-3xl font-bold bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">
        Your Cart, {username} 🍕
      </h2>

      <div className="mt-6 rounded-xl bg-white/70 shadow-lg backdrop-blur-md p-4 border border-gray-200">
        <ul className="divide-y divide-gray-200">
          {cart.map((item) => (
            <CartItem item={item} key={item.pizzaId} />
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button
          to="/order/new"
          type="primary"
          className="px-6 py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-200"
        >
          Order Pizzas 🍽️
        </Button>

        <Button
          type="secondary"
          onClick={() => dispatch(clearCart())}
          className="px-6 py-2 rounded-full hover:bg-red-100 transition-all duration-200"
        >
          Clear Cart 🗑️
        </Button>
      </div>
    </div>
  );
}

export default Cart;
