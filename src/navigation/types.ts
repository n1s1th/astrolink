import {NavigatorScreenParams} from '@react-navigation/native';

export type AuthStackParamList = {
  Login: {registeredUsername?: string} | undefined;
  Register: undefined;
};

export type HomeStackParamList = {
  HomeFeed: undefined;
  Details: {itemId: number};
};

export type FavouritesStackParamList = {
  FavouritesList: undefined;
  Details: {itemId: number};
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  FavouritesTab: NavigatorScreenParams<FavouritesStackParamList>;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};
