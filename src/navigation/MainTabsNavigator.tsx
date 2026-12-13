import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Feather from 'react-native-vector-icons/Feather';
import {useAppSelector} from '../store/hooks';
import {useTheme} from '../theme/useTheme';
import {FavouritesStackNavigator} from './FavouritesStackNavigator';
import {HomeStackNavigator} from './HomeStackNavigator';
import {MainTabParamList} from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const renderHomeIcon = ({color, size}: {color: string; size: number}) => (
  <Feather name="compass" color={color} size={size} />
);

const renderFavouritesIcon = ({color, size}: {color: string; size: number}) => (
  <Feather name="heart" color={color} size={size} />
);

export const MainTabsNavigator: React.FC = () => {
  const {colors} = useTheme();
  const favouritesCount = useAppSelector(
    state => state.favourites.items.length,
  );

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.tabBarBackground,
          borderTopColor: colors.border,
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
        },
      }}>
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          title: 'Home',
          tabBarIcon: renderHomeIcon,
        }}
      />
      <Tab.Screen
        name="FavouritesTab"
        component={FavouritesStackNavigator}
        options={{
          title: 'Favourites',
          tabBarBadge: favouritesCount > 0 ? favouritesCount : undefined,
          tabBarIcon: renderFavouritesIcon,
        }}
      />
    </Tab.Navigator>
  );
};
