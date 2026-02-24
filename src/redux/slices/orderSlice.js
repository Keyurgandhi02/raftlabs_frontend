import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createOrder, fetchAllOrders, fetchOrder } from "../../services/api";

// Place order async thunk
export const placeOrder = createAsyncThunk(
  "order/placeOrder",
  async (orderData) => {
    const response = await createOrder(orderData);
    return response.data;
  },
);

// Fetch order by ID
export const getOrderById = createAsyncThunk("order/getOrder", async (id) => {
  const response = await fetchOrder(id);
  return response.data;
});

// Fetch all orders
export const getAllOrders = createAsyncThunk("order/getAllOrders", async () => {
  const response = await fetchAllOrders();
  return response.data;
});

// Order slice
const orderSlice = createSlice({
  name: "order",
  initialState: {
    loading: false,
    currentOrder: null,
    error: null,
    orders: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.loading = true;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.currentOrder = action.payload;
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(getOrderById.fulfilled, (state, action) => {
        state.currentOrder = action.payload;
      })
      .addCase(getAllOrders.fulfilled, (state, action) => {
        state.orders = action.payload;
      });
  },
});

export default orderSlice.reducer;
