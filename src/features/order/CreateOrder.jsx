// src/features/order/CreateOrder.jsx
import { useState } from "react";
import {
  Form,
  redirect,
  useActionData,
  useNavigation,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Button from "../../ui/Button";
import EmptyCart from "../cart/EmptyCart";

import { createOrder } from "../../services/apiRestaurant";
import { clearCart, getCart, getTotalCartPrice } from "../cart/cartSlice";
import { formatCurrency } from "../../utils/helpers";
import { fetchAddress } from "../user/userSlice";

import store from "../../store";

const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str
  );

function CreateOrder() {
  const [withPriority, setWithPriority] = useState(false);

  const {
    username,
    status: addressStatus,
    position,
    address,
    error: errorAddress,
  } = useSelector((state) => state.user);
  const isLoadingAddress = addressStatus === "loading";

  const cart = useSelector(getCart);
  const totalCartPrice = useSelector(getTotalCartPrice);
  const priorityPrice = withPriority ? totalCartPrice * 0.2 : 0;
  const totalPrice = totalCartPrice + priorityPrice;

  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const formErrors = useActionData();

  const dispatch = useDispatch();

  if (!cart.length) return <EmptyCart />;

  return (
    <div className="px-4 py-6 max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
        <h2 className="text-2xl font-bold text-stone-800 border-b pb-4">
          Ready to order? Let&apos;s go!
        </h2>

        <Form method="POST" className="space-y-6">
          {/* Customer Name */}
          <div>
            <label className="block text-sm font-medium text-stone-700">
              First Name
            </label>
            <input
              className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
              type="text"
              name="customer"
              defaultValue={username}
              required
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-sm font-medium text-stone-700">
              Phone number
            </label>
            <input
              className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
              type="tel"
              name="phone"
              required
            />
            {formErrors?.phone && (
              <p className="mt-2 rounded-md bg-red-100 p-2 text-xs text-red-700">
                {formErrors.phone}
              </p>
            )}
          </div>

          {/* Address */}
          <div className="relative">
            <label className="block text-sm font-medium text-stone-700">
              Address
            </label>
            <input
              className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-2 focus:ring-2 focus:ring-yellow-400 outline-none"
              type="text"
              name="address"
              disabled={isLoadingAddress}
              defaultValue={address}
              required
            />
            {addressStatus === "error" && (
              <p className="mt-2 rounded-md bg-red-100 p-2 text-xs text-red-700">
                {errorAddress}
              </p>
            )}

            {!position.latitude && !position.longitude && (
              <div className="absolute right-2 top-7">
                <Button
                  disabled={isLoadingAddress}
                  type="small"
                  onClick={(e) => {
                    e.preventDefault();
                    dispatch(fetchAddress());
                  }}
                >
                  Get position
                </Button>
              </div>
            )}
          </div>

          {/* Priority Option */}
          <div className="flex items-center gap-3">
            <input
              className="h-5 w-5 accent-yellow-400 focus:ring-yellow-400"
              type="checkbox"
              name="priority"
              id="priority"
              value="true"
              checked={withPriority}
              onChange={(e) => setWithPriority(e.target.checked)}
            />
            <label htmlFor="priority" className="text-stone-700 font-medium">
              Want to give your order priority?
            </label>
          </div>

          {/* Hidden Inputs */}
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <input
            type="hidden"
            name="position"
            value={
              position.longitude && position.latitude
                ? `${position.latitude},${position.longitude}`
                : ""
            }
          />

          {/* Submit Button */}
          <div className="pt-4 border-t">
            <Button
              disabled={isSubmitting || isLoadingAddress}
              type="primary"
              htmlType="submit" // ✅ ensures form submission
              className="w-full py-3 text-lg"
            >
              {isSubmitting
                ? "Placing order..."
                : `Order now for ${formatCurrency(totalPrice)}`}
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
}

export async function action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "true",
  };

  const errors = {};
  if (!isValidPhone(order.phone)) {
    errors.phone =
      "Please provide a valid phone number so we can contact you if needed.";
  }

  if (Object.keys(errors).length > 0) return errors;

  const newOrder = await createOrder(order);
  store.dispatch(clearCart());
  return redirect(`/order/${newOrder.id}`);
}

export default CreateOrder;
