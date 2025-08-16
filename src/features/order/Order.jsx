// src/features/order/Order.jsx
import { useEffect } from "react";
import { useFetcher, useLoaderData } from "react-router-dom";

import OrderItem from "./OrderItem";
import UpdateOrder from "./UpdateOrder";
import { getOrder } from "../../services/apiRestaurant";
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../../utils/helpers";

function Order() {
  const order = useLoaderData();
  const fetcher = useFetcher();

  useEffect(() => {
    if (!fetcher.data && fetcher.state === "idle") {
      fetcher.load("/menu");
    }
  }, [fetcher]);

  const {
    id,
    status,
    priority,
    priorityPrice,
    orderPrice,
    estimatedDelivery,
    cart,
  } = order;

  const deliveryIn = calcMinutesLeft(estimatedDelivery);

  return (
    <div className="max-w-3xl mx-auto space-y-8 px-4 py-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white shadow-sm rounded-lg p-4 border border-stone-200">
        <h2 className="text-2xl font-bold text-stone-800">
          Order <span className="text-yellow-600">#{id}</span>
        </h2>
        <div className="space-x-2">
          {priority && (
            <span className="rounded-full bg-red-500 px-3 py-1 text-sm font-semibold uppercase tracking-wide text-red-50 shadow">
              Priority
            </span>
          )}
          <span
            className={`rounded-full px-3 py-1 text-sm font-semibold uppercase tracking-wide text-white shadow ${
              status === "delivered" ? "bg-green-600" : "bg-blue-500"
            }`}
          >
            {status} order
          </span>
        </div>
      </div>

      {/* Delivery Info */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-yellow-50 border border-yellow-200 rounded-lg px-6 py-5 shadow-sm">
        <p className="font-medium text-yellow-800">
          {deliveryIn >= 0
            ? `Only ${deliveryIn} minutes left 😃`
            : "Order should have arrived"}
        </p>
        <p className="text-xs text-yellow-700 italic">
          (Estimated delivery: {formatDate(estimatedDelivery)})
        </p>
      </div>

      {/* Order Items */}
      <ul className="divide-y divide-stone-200 bg-white rounded-lg border border-stone-200 shadow-sm">
        {cart.map((item) => (
          <OrderItem
            key={item.pizzaId}
            item={item}
            isLoadingIngredients={fetcher.state === "loading"}
            ingredients={
              fetcher?.data?.find((el) => el.id === item.pizzaId)
                ?.ingredients ?? []
            }
          />
        ))}
      </ul>

      {/* Price Summary */}
      <div className="space-y-2 bg-stone-50 border border-stone-200 rounded-lg px-6 py-5 shadow-sm">
        <p className="text-sm font-medium text-stone-700">
          Pizza total: {formatCurrency(orderPrice)}
        </p>
        {priority && (
          <p className="text-sm font-medium text-red-600">
            Priority fee: {formatCurrency(priorityPrice)}
          </p>
        )}
        <p className="text-lg font-bold text-stone-900">
          Total due: {formatCurrency(orderPrice + priorityPrice)}
        </p>
      </div>

      {/* Update Order Button */}
      {!priority && (
        <div className="flex justify-end">
          <UpdateOrder order={order} />
        </div>
      )}
    </div>
  );
}

export async function loader({ params }) {
  const order = await getOrder(params.orderId);
  return order;
}

export default Order;
