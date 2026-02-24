import { render, screen, fireEvent } from "@testing-library/react";
import CheckoutPage from "./CheckoutPage";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../redux/slices/cartSlice";
import { MemoryRouter } from "react-router-dom";

function renderWithProviders(component) {
  const store = configureStore({
    reducer: { cart: cartReducer },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>{component}</MemoryRouter>
    </Provider>,
  );
}

test("shows validation errors when form is empty", () => {
  renderWithProviders(<CheckoutPage />);

  const button = screen.getByText("Place Order");
  fireEvent.click(button);

  expect(screen.getByText("Full name is required")).toBeInTheDocument();
  expect(screen.getByText("Address is required")).toBeInTheDocument();
});
