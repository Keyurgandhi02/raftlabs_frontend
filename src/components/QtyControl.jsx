import { useDispatch } from "react-redux";
import { updateQuantity, removeFromCart } from "../redux/slices/cartSlice";

const QuantityControl = ({ item, quantity, showRemove = false }) => {
  const dispatch = useDispatch();

  // Handle incrementing the quantity
  const handleIncrement = () => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: quantity + 1,
      }),
    );
  };

  // Handle decrementing the quantity
  const handleDecrement = () => {
    if (quantity === 1) {
      dispatch(removeFromCart(item.id));
    } else {
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: quantity - 1,
        }),
      );
    }
  };

  return (
    <div className="h-9 w-full flex items-center border border-gray-300 rounded-md overflow-hidden justify-between">
      <button
        onClick={handleDecrement}
        className="h-full w-1/3 flex items-center justify-center text-gray-600 hover:bg-gray-100 font-medium"
      >
        −
      </button>

      <span className="w-1/3 text-center font-semibold text-sm">
        {quantity}
      </span>

      <button
        onClick={handleIncrement}
        className="h-full w-1/3 flex items-center justify-center text-gray-600 hover:bg-gray-100 font-medium"
      >
        +
      </button>

      {showRemove && (
        <button
          onClick={() => dispatch(removeFromCart(item.id))}
          className="text-red-500 text-sm"
        >
          Remove
        </button>
      )}
    </div>
  );
};

export default QuantityControl;
