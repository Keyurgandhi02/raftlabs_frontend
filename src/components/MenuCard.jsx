import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import QuantityControl from "./QtyControl";

function MenuCard({ item }) {
  const dispatch = useDispatch();

  // Get Cart Items from Redux Store
  const cartItems = useSelector((state) => state.cart.items);

  // Check Existing Item in Cart
  const existingItem = cartItems.find((i) => i.id === item.id);
  const isInCart = !!existingItem;

  // handle add to cart
  const handleAddToCart = () => {
    dispatch(addToCart({ ...item, quantity: 1 }));
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image Section with Category Badge */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
        <span className="absolute top-1 right-1 bg-blue-600 text-white px-2 py-0.5 rounded-full text-xs font-semibold">
          {item.category}
        </span>
      </div>

      {/* Details and Actions */}
      <div className="p-3">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-sm font-bold text-gray-800 line-clamp-1">
            {item.name}
          </h3>
          <span className="text-base font-bold text-green-600 whitespace-nowrap ml-2">
            ₹{item.price}
          </span>
        </div>

        <p className="text-gray-600 text-start text-xs mb-3 line-clamp-1">
          {item.description}
        </p>

        {/* Add to Cart Button and Quantity Control */}
        <div className="flex items-center justify-between gap-2">
          {isInCart ? (
            <QuantityControl item={item} quantity={existingItem.quantity} />
          ) : (
            <button
              onClick={handleAddToCart}
              className="h-9 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium transition-all duration-300 flex items-center justify-center flex-1"
            >
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default MenuCard;
