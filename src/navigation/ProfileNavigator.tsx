import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProfileHeaderBar, type ProfileHeaderAction } from '../components/composed/ProfileHeaderBar';
import { FavouriteWinesAndRegionsScreen } from '../screens/FavouriteWinesAndRegionsScreen';
import { MyReviewsFeedScreen } from '../screens/MyReviewsFeedScreen';
import { ProfileHeaderScreen } from '../screens/ProfileHeaderScreen';
import { WineCellarScreen } from '../screens/WineCellarScreen';
import { WineComparisonResultsScreen } from '../screens/WineComparisonResultsScreen';
import { WineComparisonStepOneScreen } from '../screens/WineComparisonStepOneScreen';
import { WineComparisonStepTwoScreen } from '../screens/WineComparisonStepTwoScreen';
import { WineJourneyOverviewScreen } from '../screens/WineJourneyOverviewScreen';
import { WinePairingScreen } from '../screens/WinePairingScreen';
import { colors } from '../theme';
import type { ProfileStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<ProfileStackParamList>();

function createHeaderActions(navigateTo: (screen: keyof ProfileStackParamList) => void): ReadonlyArray<ProfileHeaderAction> {
  return [
    {
      key: 'notifications',
      iconName: 'bell-outline',
      accessibilityLabel: 'Open reviews',
      onPress: () => navigateTo('MyReviewsFeed'),
    },
    {
      key: 'menu',
      iconName: 'dots-horizontal',
      accessibilityLabel: 'Open comparison tool',
      onPress: () => navigateTo('WineComparisonStepOne'),
    },
  ] as const;
}

export function ProfileNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator
      initialRouteName="ProfileHeader"
      screenOptions={({ navigation, route }) => ({
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: colors.bgCanvas },
        gestureEnabled: true,
        header: ({ back, options }) => (
          <ProfileHeaderBar
            actions={createHeaderActions((screen) => navigation.navigate(screen))}
            onBackPress={back || navigation.canGoBack() ? () => navigation.goBack() : undefined}
            showBackButton
            title={typeof options.title === 'string' ? options.title : route.name}
          />
        ),
      })}
    >
      <Stack.Screen
        name="ProfileHeader"
        component={ProfileHeaderScreen}
        options={{ title: 'Riaan_du_toit' }}
      />
      <Stack.Screen
        name="WineJourneyOverview"
        component={WineJourneyOverviewScreen}
        options={{ title: 'Wine Journey' }}
      />
      <Stack.Screen
        name="FavouriteWinesAndRegions"
        component={FavouriteWinesAndRegionsScreen}
        options={{ title: 'Favourite Wines' }}
      />
      <Stack.Screen
        name="WineCellar"
        component={WineCellarScreen}
        options={{ title: 'Wine Cellar' }}
      />
      <Stack.Screen
        name="WinePairing"
        component={WinePairingScreen}
        options={{ title: 'Wine Pairing' }}
      />
      <Stack.Screen
        name="MyReviewsFeed"
        component={MyReviewsFeedScreen}
        options={{ title: 'My Reviews' }}
      />
      <Stack.Screen
        name="WineComparisonStepOne"
        component={WineComparisonStepOneScreen}
        options={{ title: 'Compare Wines: Step 1' }}
      />
      <Stack.Screen
        name="WineComparisonStepTwo"
        component={WineComparisonStepTwoScreen}
        options={{ title: 'Compare Wines: Step 2' }}
      />
      <Stack.Screen
        name="WineComparisonResults"
        component={WineComparisonResultsScreen}
        options={{ title: 'Comparison Results' }}
      />
    </Stack.Navigator>
  );
}
