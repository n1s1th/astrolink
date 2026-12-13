import React, {useEffect, useMemo} from 'react';
import {Linking, StatusBar, StyleSheet, View} from 'react-native';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  createNavigationContainerRef,
} from '@react-navigation/native';
import {parseArticleIdFromDeepLink} from '../features/articles/utils/shareAndDeepLink';
import {
  bootstrapSession,
  clearPendingDeepLinkItemId,
  setPendingDeepLinkItemId,
} from '../features/auth/store/authSlice';
import {hydrateFavourites} from '../features/favourites/store/favouritesSlice';
import {hydrateTheme} from '../features/settings/store/themeSlice';
import {LoadingState} from '../shared/components/LoadingState';
import {useAppDispatch, useAppSelector} from '../store/hooks';
import {useTheme} from '../theme/useTheme';
import {AuthStackNavigator} from './AuthStackNavigator';
import {mainAppLinking} from './linking';
import {MainTabsNavigator} from './MainTabsNavigator';
import {MainTabParamList} from './types';

export const navigationRef = createNavigationContainerRef<MainTabParamList>();

export const RootNavigator: React.FC = () => {
  const dispatch = useAppDispatch();
  const {colors, isDark} = useTheme();
  const {token, isHydrating, pendingDeepLinkItemId} = useAppSelector(
    state => state.auth,
  );
  const isAuthenticated = Boolean(token);

  useEffect(() => {
    dispatch(bootstrapSession());
    dispatch(hydrateFavourites());
    dispatch(hydrateTheme());
  }, [dispatch]);

  // Capture incoming deep links if the user is not yet authenticated,
  // so we can navigate directly to the shared article once they sign in.
  useEffect(() => {
    const captureIfUnauthenticated = (url: string | null) => {
      if (!url || isAuthenticated) {
        return;
      }
      const parsedId = parseArticleIdFromDeepLink(url);
      if (parsedId) {
        dispatch(setPendingDeepLinkItemId(parsedId));
      }
    };

    Linking.getInitialURL()
      .then(captureIfUnauthenticated)
      .catch(() => undefined);

    const subscription = Linking.addEventListener('url', ({url}) => {
      captureIfUnauthenticated(url);
    });

    return () => {
      subscription.remove();
    };
  }, [dispatch, isAuthenticated]);

  // Flush any deferred deep link immediately after authentication completes.
  useEffect(() => {
    if (!isAuthenticated || !pendingDeepLinkItemId) {
      return;
    }

    const timer = setTimeout(() => {
      if (navigationRef.isReady()) {
        navigationRef.navigate('HomeTab', {
          screen: 'Details',
          params: {itemId: pendingDeepLinkItemId},
        });
        dispatch(clearPendingDeepLinkItemId());
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [dispatch, isAuthenticated, pendingDeepLinkItemId]);

  const navTheme = useMemo(() => {
    const base = isDark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.textPrimary,
        border: colors.border,
        notification: colors.accent,
      },
    };
  }, [colors, isDark]);

  if (isHydrating) {
    return (
      <View
        style={[styles.loadingContainer, {backgroundColor: colors.background}]}>
        <StatusBar
          barStyle={colors.statusBarStyle}
          backgroundColor={colors.background}
        />
        <LoadingState message="Restoring your AstroLink session..." />
      </View>
    );
  }

  return (
    <>
      <StatusBar
        barStyle={colors.statusBarStyle}
        backgroundColor={colors.background}
      />
      <NavigationContainer
        ref={navigationRef}
        theme={navTheme}
        linking={isAuthenticated ? mainAppLinking : undefined}>
        {isAuthenticated ? <MainTabsNavigator /> : <AuthStackNavigator />}
      </NavigationContainer>
    </>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
  },
});
