import * as Keychain from 'react-native-keychain';
import {StoredSession} from '../types/auth.types';

const AUTH_KEYCHAIN_SERVICE = 'com.astrolink.auth.session';

/**
 * Stores the authentication token and user profile securely in the
 * OS Keychain (iOS) / Keystore (Android). Tokens are never written
 * to AsyncStorage or MMKV.
 */
export const saveSecureSession = async (
  session: StoredSession,
): Promise<void> => {
  await Keychain.setGenericPassword(
    session.user.username,
    JSON.stringify(session),
    {
      service: AUTH_KEYCHAIN_SERVICE,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    },
  );
};

export const getSecureSession = async (): Promise<StoredSession | null> => {
  try {
    const credentials = await Keychain.getGenericPassword({
      service: AUTH_KEYCHAIN_SERVICE,
    });
    if (!credentials) {
      return null;
    }
    const parsed = JSON.parse(credentials.password) as Partial<StoredSession>;
    if (!parsed.token || !parsed.user?.username) {
      return null;
    }
    return parsed as StoredSession;
  } catch {
    return null;
  }
};

export const clearSecureSession = async (): Promise<void> => {
  await Keychain.resetGenericPassword({
    service: AUTH_KEYCHAIN_SERVICE,
  });
};
