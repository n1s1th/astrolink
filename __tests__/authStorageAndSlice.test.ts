import * as Keychain from 'react-native-keychain';
import {
  clearSecureSession,
  getSecureSession,
  saveSecureSession,
} from '../src/features/auth/services/tokenStorage';
import authReducer, {
  clearPendingDeepLinkItemId,
  logoutSession,
  persistSession,
  setPendingDeepLinkItemId,
} from '../src/features/auth/store/authSlice';
import {StoredSession} from '../src/features/auth/types/auth.types';

const mockSession: StoredSession = {
  token: 'jwt-secure-token-123',
  user: {
    id: 1,
    username: 'emilys',
    email: 'emily@example.com',
    firstName: 'Emily',
    lastName: 'Johnson',
  },
};

describe('tokenStorage (Keychain)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('stores and clears sessions via react-native-keychain', async () => {
    await saveSecureSession(mockSession);
    expect(Keychain.setGenericPassword).toHaveBeenCalledWith(
      'emilys',
      JSON.stringify(mockSession),
      expect.objectContaining({
        service: 'com.astrolink.auth.session',
      }),
    );

    await clearSecureSession();
    expect(Keychain.resetGenericPassword).toHaveBeenCalledWith({
      service: 'com.astrolink.auth.session',
    });
  });

  it('restores a valid session from Keychain and returns null when empty', async () => {
    (Keychain.getGenericPassword as jest.Mock).mockResolvedValueOnce({
      username: 'emilys',
      password: JSON.stringify(mockSession),
    });

    const restored = await getSecureSession();
    expect(restored).toEqual(mockSession);

    (Keychain.getGenericPassword as jest.Mock).mockResolvedValueOnce(false);
    const empty = await getSecureSession();
    expect(empty).toBeNull();
  });
});

describe('authSlice', () => {
  it('sets session on persistSession and clears state on logoutSession', () => {
    const loggedIn = authReducer(
      {
        user: null,
        token: null,
        isHydrating: false,
        pendingDeepLinkItemId: 28000,
      },
      persistSession.fulfilled(mockSession, 'req-1', mockSession),
    );
    expect(loggedIn.token).toBe('jwt-secure-token-123');
    expect(loggedIn.user?.username).toBe('emilys');

    const loggedOut = authReducer(
      loggedIn,
      logoutSession.fulfilled(undefined, 'req-2'),
    );
    expect(loggedOut.token).toBeNull();
    expect(loggedOut.user).toBeNull();
    expect(loggedOut.pendingDeepLinkItemId).toBeNull();
  });

  it('tracks and clears deferred deep link IDs', () => {
    const withPending = authReducer(
      {
        user: null,
        token: null,
        isHydrating: false,
        pendingDeepLinkItemId: null,
      },
      setPendingDeepLinkItemId(31415),
    );
    expect(withPending.pendingDeepLinkItemId).toBe(31415);

    const cleared = authReducer(withPending, clearPendingDeepLinkItemId());
    expect(cleared.pendingDeepLinkItemId).toBeNull();
  });
});
