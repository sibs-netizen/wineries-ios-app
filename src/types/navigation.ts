import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
};

export type HomeStackParamList = {
  HomeFeed: undefined;
};

export type ProfileStackParamList = {
  ProfileHeader: undefined;
  WineJourneyOverview: undefined;
  FavouriteWinesAndRegions: undefined;
  WineCellar: undefined;
  WinePairing: undefined;
  MyReviewsFeed: undefined;
  WineComparisonStepOne: undefined;
  WineComparisonStepTwo: undefined;
  WineComparisonResults: undefined;
};

export type AppTabsParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  SearchTab: undefined;
  AddTab: undefined;
  SavedTab: undefined;
  ProfileTab: NavigatorScreenParams<ProfileStackParamList>;
};

export type RootStackParamList = {
  AppTabs: NavigatorScreenParams<AppTabsParamList>;
  AddReviewModal: undefined;
};
