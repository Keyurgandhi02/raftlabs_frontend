import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllOrders } from "../redux/slices/orderSlice";

const OrderHistoryPage = () => {
  const dispatch = useDispatch();

  // Get orders from Redux store
  const orders = useSelector((state) => state.order.orders || []);

  // Fetch orders on component mount
  useEffect(() => {
    dispatch(getAllOrders());
  }, [dispatch]);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Order History</h1>

        {orders?.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-10 text-center">
            <p className="text-gray-500 text-lg">No past orders found.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Loop through orders and display them */}
            {orders?.map((order) => {
              const total = order.items.reduce(
                (acc, item) => acc + item.price * item.quantity,
                0,
              );

              return (
                <div
                  key={order.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {/* Order Details */}
                    <div className="space-y-2 text-start">
                      <p className="font-semibold text-lg text-gray-800">
                        Order No: #{order.id}
                      </p>

                      <p className="text-sm text-gray-500">
                        {order.items.length} items - ₹{total}
                      </p>

                      <span
                        className={`inline-block px-3 py-1 text-xs font-medium rounded-full
                      ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-700"
                          : order.status === "Preparing"
                            ? "bg-yellow-100 text-yellow-700"
                            : order.status === "Out for Delivery"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-600"
                      }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistoryPage;
