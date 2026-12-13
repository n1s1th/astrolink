import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {SpaceArticle, SpaceArticlesResponse} from '../types/article.types';

export const spaceflightApi = createApi({
  reducerPath: 'spaceflightApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.spaceflightnewsapi.net/v4',
  }),
  tagTypes: ['Article'],
  endpoints: builder => ({
    getArticles: builder.query<SpaceArticlesResponse, {limit?: number} | void>({
      query: params => ({
        url: '/articles/',
        params: {
          limit: params?.limit ?? 20,
          ordering: '-published_at',
        },
      }),
      providesTags: result =>
        result
          ? [
              ...result.results.map(({id}) => ({
                type: 'Article' as const,
                id,
              })),
              {type: 'Article', id: 'LIST'},
            ]
          : [{type: 'Article', id: 'LIST'}],
    }),
    getArticleById: builder.query<SpaceArticle, number>({
      query: id => `/articles/${id}/`,
      providesTags: (_result, _error, id) => [{type: 'Article', id}],
    }),
  }),
});

export const {useGetArticlesQuery, useGetArticleByIdQuery} = spaceflightApi;
