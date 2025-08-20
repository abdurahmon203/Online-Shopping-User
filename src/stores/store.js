import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { GetCategories } from "../services/Category";
import { GetProducts } from "../services/Product";

export const store = configureStore({
  reducer: {
    [GetCategories.reducerPath]: GetCategories.reducer,
    [GetProducts.reducerPath]: GetProducts.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(GetCategories.middleware)
      .concat(GetProducts.middleware),
});

setupListeners(store.dispatch);
