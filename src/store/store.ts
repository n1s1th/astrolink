import {configureStore} from '@reduxjs/toolkit';
import {authApi} from '../features/auth/api/authApi';
import authReducer from '../features/auth/store/authSlice';
import {spaceflightApi} from '../features/articles/api/spaceflightApi';
import favouritesReducer from '../features/favourites/store/favouritesSlice';
import themeReducer from '../features/settings/store/themeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    favourites: favouritesReducer,
    theme: themeReducer,
    [authApi.reducerPath]: authApi.reducer,
    [spaceflightApi.reducerPath]: spaceflightApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(spaceflightApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
