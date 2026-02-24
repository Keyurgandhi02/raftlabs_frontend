import { useEffect, useState } from "react";
import { fetchMenu } from "../services/api";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import MenuCard from "../components/MenuCard";
import Loader from "../components/Loader";

const HomePage = () => {
  const dispatch = useDispatch();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load menu items on component mount
  useEffect(() => {
    const loadMenu = async () => {
      try {
        setLoading(true);
        const res = await fetchMenu();
        setItems(res.data);
      } catch (err) {
        setError("Failed to load menu");
      } finally {
        setLoading(false);
      }
    };

    loadMenu();
  }, []);

  // Add to Cart handler
  const handleAddToCart = (itemWithQuantity) => {
    dispatch(addToCart(itemWithQuantity));
  };

  return (
    <div className="min-h-screen py-6">
      {loading && <Loader />}
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-start mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-1">Our Menu</h1>
          <p className="text-gray-600 text-sm">
            Delicious food, delivered to your door
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {items.map((item) => (
            <MenuCard key={item.id} item={item} onAddToCart={handleAddToCart} />
          ))}
        </div>
      </div>
      {error && <h1 className="text-red-500">{error}</h1>}
    </div>
  );
};

export default HomePage;
