import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  clearSecureSession,
  getSecureSession,
  saveSecureSession,
} from '../services/tokenStorage';
import {AuthUser, StoredSession} from '../types/auth.types';

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isHydrating: boolean;
  pendingDeepLinkItemId: number | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isHydrating: true,
  pendingDeepLinkItemId: null,
};

export const bootstrapSession = createAsyncThunk<StoredSession | null>(
  'auth/bootstrapSession',
  async () => {
    return getSecureSession();
  },
);

export const persistSession = createAsyncThunk<StoredSession, StoredSession>(
  'auth/persistSession',
  async session => {
    await saveSecureSession(session);
    return session;
  },
);

export const logoutSession = createAsyncThunk<void>(
  'auth/logoutSession',
  async () => {
    await clearSecureSession();
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setPendingDeepLinkItemId(state, action: PayloadAction<number | null>) {
      state.pendingDeepLinkItemId = action.payload;
    },
    clearPendingDeepLinkItemId(state) {
      state.pendingDeepLinkItemId = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(bootstrapSession.pending, state => {
        state.isHydrating = true;
      })
      .addCase(bootstrapSession.fulfilled, (state, action) => {
        state.isHydrating = false;
        if (action.payload) {
          state.user = action.payload.user;
          state.token = action.payload.token;
        } else {
          state.user = null;
          state.token = null;
        }
      })
      .addCase(bootstrapSession.rejected, state => {
        state.isHydrating = false;
        state.user = null;
        state.token = null;
      })
      .addCase(persistSession.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(logoutSession.fulfilled, state => {
        state.user = null;
        state.token = null;
        state.pendingDeepLinkItemId = null;
      });
  },
});

export const {setPendingDeepLinkItemId, clearPendingDeepLinkItemId} =
  authSlice.actions;
export default authSlice.reducer;
