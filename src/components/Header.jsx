import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Header() {
  // Fetch cart items from Redux store to calculate total quantity for display in cart button
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto  py-4 flex items-center justify-between">
        {/* Logo and Title */}
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-gray-800">Food App</h1>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-8">
          <Link
            to="/"
            className="text-gray-600 hover:text-blue-600 font-medium transition"
          >
            Home
          </Link>

          <Link
            to="/orders"
            className="text-gray-600 hover:text-blue-600 font-medium transition"
          >
            Orders
          </Link>
        </nav>

        {/* Cart Button */}
        <Link
          to="/cart"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition flex items-center space-x-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
          </svg>
          <span>Cart ({totalItems})</span>
        </Link>
      </div>
    </header>
  );
}

export default Header;
