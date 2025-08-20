import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const GetCategories = createApi({
  reducerPath: "GetCategories",
  baseQuery: fetchBaseQuery({ baseUrl: "http://37.27.29.18:8002/" }),
  tagTypes: ["Categories"],
  endpoints: (builder) => ({
    getCategory: builder.query({
      query: () => `Category/get-categories`,
      providesTags: ["Categories"],
    }),
    GetById: builder.query({
      query: (id) => `Product/get-product-by-id?id=${id}`,
      providesTags: ["Categories"],
    }),
  }),
});
export const { useGetCategoryQuery, useGetByIdQuery } = GetCategories;
