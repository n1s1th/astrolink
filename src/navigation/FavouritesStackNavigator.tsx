import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {DetailsScreen} from '../features/articles/screens/DetailsScreen';
import {FavouritesScreen} from '../features/favourites/screens/FavouritesScreen';
import {useTheme} from '../theme/useTheme';
import {FavouritesStackParamList} from './types';

const Stack = createNativeStackNavigator<FavouritesStackParamList>();

export const FavouritesStackNavigator: React.FC = () => {
  const {colors} = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {backgroundColor: colors.surface},
        headerTintColor: colors.textPrimary,
        headerShadowVisible: false,
      }}>
      <Stack.Screen
        name="FavouritesList"
        component={FavouritesScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{title: 'Article Details'}}
      />
    </Stack.Navigator>
  );
};
