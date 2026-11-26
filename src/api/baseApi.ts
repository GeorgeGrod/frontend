
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Post } from '../types/post';

export type AuthRequest = {
  email: string;
  password: string;
};

export type User = {
  id: number;
  email: string;
};

export const baseApi = createApi({
  reducerPath: 'api',

  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:8000',
    credentials: 'include',
  }),

  tagTypes: ['CurrentUser'],

  endpoints: (builder) => ({
    getPosts: builder.query<Post[], void>({
      query: () => '/posts',
    }),

    register: builder.mutation<{ message?: string }, AuthRequest>({
      query: (body) => ({
        url: '/users/register',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['CurrentUser'],
    }),

    login: builder.mutation<{ message?: string }, AuthRequest>({
      query: (body) => ({
        url: '/users/login',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['CurrentUser'],
    }),

    getMe: builder.query<User, void>({
      query: () => '/users/me',
      providesTags: ['CurrentUser'],
    }),
  }),
});

export const {useGetPostsQuery, useRegisterMutation, useLoginMutation, useGetMeQuery} = baseApi;
