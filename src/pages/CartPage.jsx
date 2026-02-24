import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { removeFromCart } from "../redux/slices/cartSlice";
import QtyControl from "../components/QtyControl";

const CartPage = () => {
  const dispatch = useDispatch();

  // Get Cart Items from Redux Store
  const cartItems = useSelector((state) => state.cart.items);

  // Calculate Total Price
  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (
    <div className="min-h-screen">
      {cartItems.length === 0 ? (
        <NoItemInCart />
      ) : (
        <div className="max-w-5xl mx-auto px-4 mt-10">
          <h1 className="text-3xl font-bold mb-8 text-gray-800">Your Cart</h1>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            {/* Cart Items */}
            <div className="space-y-8">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-gray-200 pb-8 last:border-b-0"
                >
                  {/* Item Details */}
                  <div className="flex items-center gap-5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg shadow-sm flex-shrink-0"
                    />

                    <div className="text-start">
                      <h3 className="font-semibold text-lg text-gray-800">
                        {item.name}
                      </h3>
                      <p className="text-gray-500 text-sm mt-1">
                        ₹{item.price}
                      </p>
                    </div>
                  </div>

                  {/* Quantity and Remove Button */}
                  <div className="flex items-center gap-8 sm:self-center">
                    <div className="min-w-[120px] flex justify-center">
                      <QtyControl item={item} quantity={item.quantity} />
                    </div>

                    <p className="font-semibold text-gray-900 text-lg min-w-[90px] text-right">
                      ₹{item.price * item.quantity}
                    </p>

                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="text-red-500 hover:text-red-700 text-sm font-medium transition whitespace-nowrap"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Total Summary */}
            <div className="mt-10 border-t border-gray-200 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  Total: ₹{total.toFixed(2)}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Inclusive of all taxes
                </p>
              </div>

              <Link
                to="/checkout"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition shadow-sm"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;

// No Item in Cart Component
const NoItemInCart = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h2 className="text-2xl font-bold mb-2">Your Cart is Empty!</h2>
      <p className="text-gray-600 mb-4">
        Looks like you haven’t added anything yet.
      </p>
      <Link
        to="/"
        className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition"
      >
        Browse Menu
      </Link>
    </div>
  );
};
