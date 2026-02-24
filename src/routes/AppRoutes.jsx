import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";
import OrderStatusPage from "../pages/OrderStatusPage";
import OrderHistoryPage from "../pages/OrderHistoryPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/order/:id" element={<OrderStatusPage />} />
      <Route path="/orders" element={<OrderHistoryPage />} />
    </Routes>
  );
};

export default AppRoutes;
