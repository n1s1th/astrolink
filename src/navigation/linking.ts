import {LinkingOptions} from '@react-navigation/native';
import {APP_SCHEME} from '../features/articles/utils/shareAndDeepLink';
import {MainTabParamList} from './types';

export const mainAppLinking: LinkingOptions<MainTabParamList> = {
  prefixes: [`${APP_SCHEME}://`],
  config: {
    screens: {
      HomeTab: {
        initialRouteName: 'HomeFeed',
        screens: {
          HomeFeed: 'home',
          Details: {
            path: 'item/:itemId',
            parse: {
              itemId: (id: string) => Number(id),
            },
            stringify: {
              itemId: (id: number) => String(id),
            },
          },
        },
      },
      FavouritesTab: {
        initialRouteName: 'FavouritesList',
        screens: {
          FavouritesList: 'favourites',
        },
      },
    },
  },
};
