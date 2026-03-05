import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../hooks/useAuth';
import { AddReviewScreen } from '../screens/AddReviewScreen';
import { LoadingScreen } from '../screens/LoadingScreen';
import { navigationTheme } from '../theme';
import type { RootStackParamList } from '../types/navigation';
import { AuthNavigator } from './AuthNavigator';
import { linking } from './linking';
import { TabNavigator } from './TabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();
const BYPASS_AUTH_FOR_PREVIEW = true;

function AppNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator
      initialRouteName="AppTabs"
      screenOptions={{
        animation: 'slide_from_right',
        gestureEnabled: true,
      }}
    >
      <Stack.Screen name="AppTabs" component={TabNavigator} options={{ headerShown: false }} />
      <Stack.Screen
        name="AddReviewModal"
        component={AddReviewScreen}
        options={{
          animation: 'slide_from_bottom',
          gestureEnabled: true,
          headerShown: false,
          presentation: 'modal',
        }}
      />
    </Stack.Navigator>
  );
}

export function RootNavigator(): React.JSX.Element {
  const { isAuthenticated, isLoading } = useAuth();
  const shouldShowAppNavigator = BYPASS_AUTH_FOR_PREVIEW || isAuthenticated;

  if (isLoading && !BYPASS_AUTH_FOR_PREVIEW) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer linking={linking} theme={navigationTheme}>
      {shouldShowAppNavigator ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
