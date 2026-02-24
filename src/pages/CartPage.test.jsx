import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";
import CartPage from "./CartPage";
import cartReducer from "../redux/slices/cartSlice";

test("calculates total correctly", () => {
  const store = configureStore({
    reducer: { cart: cartReducer },
    preloadedState: {
      cart: {
        items: [{ id: 1, name: "Pizza", price: 100, quantity: 2 }],
      },
    },
  });

  render(
    <Provider store={store}>
      <MemoryRouter>
        <CartPage />
      </MemoryRouter>
    </Provider>,
  );

  expect(screen.getByText(/Total:/)).toHaveTextContent("200.00");
});
