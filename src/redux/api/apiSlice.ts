import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  IAddBookPayload,
  IApiResponse,
  IBook,
  ICommentArgs,
  ICommentResponse,
  IDeleteBookArgs,
  IRegisterPayload,
  IRegisterResponse,
} from '../../types/globalTypes';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://boighor-server-electra51.vercel.app',
  }),
  tagTypes: ['comments'],
  endpoints: (builder) => ({
    getBooks: builder.query<IApiResponse<IBook[]>, void>({
      query: () => '/books',
    }),
    getBookDetail: builder.query<IBook, string>({
      query: (id) => `/book/${id}`,
      providesTags: ['comments'],
    }),
    postAddBook: builder.mutation<IBook, IAddBookPayload>({
      query: (data) => ({
        url: '/addbooks',
        method: 'POST',

        body: data,
      }),
    }),

    getRecentBooks: builder.query<IApiResponse<IBook[]>, void>({
      query: () => '/getbooks',
    }),

    postWishList: builder.mutation<IBook, IBook>({
      query: (data) => ({
        url: '/addwishlist',
        method: 'POST',

        body: data,
      }),
    }),

    getWishlist: builder.query<IApiResponse<IBook[]>, void>({
      query: () => '/wishlists',
    }),

    deleteBook: builder.mutation<IBook, IDeleteBookArgs>({
      query: ({ id, data }) => ({
        url: `/book/${id}`,
        method: 'Delete',

        body: data,
      }),
    }),

    postComment: builder.mutation<IBook, ICommentArgs>({
      query: ({ id, data }) => ({
        url: `/comment/${id}`,
        method: 'POST',

        body: data,
      }),
      invalidatesTags: ['comments'],
    }),
    getBookReview: builder.query<ICommentResponse, string>({
      query: (id) => `/comment/${id}`,
      providesTags: ['comments'],
    }),

    register: builder.mutation<IRegisterResponse, IRegisterPayload>({
      query: (data) => ({
        url: `/user`,
        method: 'POST',

        body: data,
      }),
    }),
  }),
});

export const {
  useGetBooksQuery,
  useGetBookDetailQuery,
  usePostCommentMutation,
  useGetBookReviewQuery,
  useRegisterMutation,
  usePostAddBookMutation,
  useDeleteBookMutation,
  usePostWishListMutation,
  useGetWishlistQuery,
  useGetRecentBooksQuery,
} = api;
