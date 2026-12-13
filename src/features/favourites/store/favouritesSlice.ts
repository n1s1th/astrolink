import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';
import {SpaceArticle} from '../../articles/types/article.types';
import {loadFavourites, saveFavourites} from '../services/favouritesStorage';

export interface FavouritesState {
  items: SpaceArticle[];
  hydrated: boolean;
}

const initialState: FavouritesState = {
  items: [],
  hydrated: false,
};

export const hydrateFavourites = createAsyncThunk<SpaceArticle[]>(
  'favourites/hydrate',
  async () => {
    return loadFavourites();
  },
);

export const toggleFavouriteAndPersist = createAsyncThunk<
  SpaceArticle[],
  SpaceArticle,
  {state: {favourites: FavouritesState}}
>('favourites/toggleAndPersist', async (article, {getState}) => {
  const current = getState().favourites.items;
  const exists = current.some(item => item.id === article.id);
  const next = exists
    ? current.filter(item => item.id !== article.id)
    : [article, ...current];
  await saveFavourites(next);
  return next;
});

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite(state, action: PayloadAction<SpaceArticle>) {
      const exists = state.items.some(item => item.id === action.payload.id);
      if (exists) {
        state.items = state.items.filter(item => item.id !== action.payload.id);
      } else {
        state.items = [action.payload, ...state.items];
      }
    },
    clearFavourites(state) {
      state.items = [];
    },
  },
  extraReducers: builder => {
    builder
      .addCase(hydrateFavourites.fulfilled, (state, action) => {
        state.items = action.payload;
        state.hydrated = true;
      })
      .addCase(hydrateFavourites.rejected, state => {
        state.hydrated = true;
      })
      .addCase(toggleFavouriteAndPersist.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export const {toggleFavourite, clearFavourites} = favouritesSlice.actions;
export default favouritesSlice.reducer;
