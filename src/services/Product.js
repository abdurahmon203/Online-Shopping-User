import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const GetProducts = createApi({
  reducerPath: "GetProducts",
  baseQuery: fetchBaseQuery({ baseUrl: "http://37.27.29.18:8002/" }),
  tagTypes: ["Products"],
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => `Product/get-products`,
      providesTags: ["Products"],
    }),
  }),
});
export const { useGetProductsQuery } = GetProducts;
