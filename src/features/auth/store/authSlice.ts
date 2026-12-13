import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';
import {spaceflightApi} from '../../articles/api/spaceflightApi';
import {authApi} from '../api/authApi';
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
    const stored = await getSecureSession();
    if (!stored) {
      return null;
    }

    try {
      const response = await fetch('https://dummyjson.com/auth/me', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${stored.token}`,
        },
      });

      if (response.status === 401) {
        await clearSecureSession();
        return null;
      }

      if (response.ok) {
        const freshUser = (await response.json()) as Partial<AuthUser>;
        if (freshUser.username) {
          const updatedSession: StoredSession = {
            token: stored.token,
            user: {
              id: freshUser.id ?? stored.user.id,
              username: freshUser.username,
              email: freshUser.email ?? stored.user.email,
              firstName: freshUser.firstName ?? stored.user.firstName,
              lastName: freshUser.lastName ?? stored.user.lastName,
              image: freshUser.image ?? stored.user.image,
            },
          };
          await saveSecureSession(updatedSession);
          return updatedSession;
        }
      }
    } catch {
      // Offline or transient network error: keep the verified local Keychain session
    }

    return stored;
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
  async (_, {dispatch}) => {
    await clearSecureSession();
    dispatch(authApi.util.resetApiState());
    dispatch(spaceflightApi.util.resetApiState());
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
