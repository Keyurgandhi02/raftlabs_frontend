import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../redux/slices/orderSlice";
import { clearCart } from "../redux/slices/cartSlice";
import FormInput from "../components/FormInput";
import FormTextarea from "../components/FormTextarea";
import { validate } from "../utils/validators";

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
  });

  // Get Cart Items from Redux Store
  const cartItems = useSelector((state) => state.cart.items);

  // Calculate Total Price
  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  // Handle Form Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Form Validation Rules
  const validationRules = {
    name: [{ type: "required", message: "Full name is required" }],
    address: [{ type: "required", message: "Address is required" }],
    phone: [
      { type: "required", message: "Phone number is required" },
      {
        type: "pattern",
        pattern: /^[0-9]{10}$/,
        message: "Enter valid 10-digit phone number",
      },
    ],
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate Form Data
    const newErrors = validate(formData, validationRules);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;
    setLoading(true);

    // Dispatch Place Order Action
    const result = await dispatch(
      placeOrder({
        items: cartItems,
        customer: formData,
      }),
    );
    setLoading(false);

    // If order is placed successfully, clear cart and navigate to order status page
    if (result.payload?.id) {
      dispatch(clearCart());
      navigate(`/order/${result.payload.id}`);
    }
  };

  return (
    <div className="min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Delivery Details Form */}
        <div className="lg:col-span-2 border-2 p-6 rounded-xl shadow-sm">
          <h2 className="text-2xl font-bold mb-6">Delivery Details</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <FormInput
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
            />

            <FormInput
              label="Phone Number"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              error={errors.phone}
            />

            <FormTextarea
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              error={errors.address}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition"
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-white p-6 rounded-xl shadow-sm h-fit sticky top-24 border-2">
          <h3 className="text-xl font-semibold mb-6">Order Summary</h3>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          {/* Total Price */}
          <div className="border-t mt-6 pt-4 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
