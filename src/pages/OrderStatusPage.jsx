import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getOrderById } from "../redux/slices/orderSlice";
import Loader from "../components/Loader";
import OrderProgress from "../components/OrderProgress";

const OrderStatusPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get current order details from Redux store
  const { currentOrder, loading } = useSelector((state) => state.order);

  useEffect(() => {
    // If order is already delivered, no need to poll for updates
    if (currentOrder?.status === "Delivered") {
      clearInterval(interval);
    }

    // Fetch order details immediately on component mount and then start polling every 5 seconds
    dispatch(getOrderById(id));

    const interval = setInterval(() => {
      dispatch(getOrderById(id));
    }, 5000);

    return () => clearInterval(interval);
  }, [dispatch, id]);

  // Show loader while fetching order details
  if (loading || !currentOrder) {
    return <Loader />;
  }

  // If order is delivered, show alert and redirect to home page
  useEffect(() => {
    if (currentOrder?.status === "Delivered") {
      alert("🎉 Wow! Your order has been delivered!");
      navigate("/");
    }
  }, [currentOrder?.status, navigate]);

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-sm">
        <h1 className="text-sm font-bold mb-4">Order No: #{currentOrder.id}</h1>

        {/* Order Items */}
        <div className="space-y-3 mb-10">
          {currentOrder.items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between border-b border-gray-200 pb-4"
            >
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        {/* Order Progress */}
        <p className="mb-6 border-2 border-gray-200 rounded-lg p-4 bg-gray-50">
          Status: <OrderProgress currentStatus={currentOrder.status} />
        </p>
      </div>
    </div>
  );
};

export default OrderStatusPage;
