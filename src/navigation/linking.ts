import type { LinkingOptions } from '@react-navigation/native';
import * as Linking from 'expo-linking';
import type { RootStackParamList } from '../types/navigation';

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [Linking.createURL('/'), 'wineriesai://'],
  config: {
    screens: {
      AppTabs: {
        screens: {
          HomeTab: {
            screens: {
              HomeFeed: 'home',
            },
          },
          SearchTab: 'search',
          AddTab: 'add',
          SavedTab: 'saved',
          ProfileTab: {
            screens: {
              ProfileHeader: 'profile',
              WineJourneyOverview: 'profile/journey',
              FavouriteWinesAndRegions: 'profile/favourites',
              WineCellar: 'profile/cellar',
              WinePairing: 'profile/pairing',
              MyReviewsFeed: 'profile/reviews',
              WineComparisonStepOne: 'profile/comparison/step-1',
              WineComparisonStepTwo: 'profile/comparison/step-2',
              WineComparisonResults: 'profile/comparison/results',
            },
          },
        },
      },
      AddReviewModal: 'review/new',
    },
  },
};
