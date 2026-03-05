import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CustomBottomTabBar } from '../components/composed/CustomBottomTabBar';
import { AddTabPlaceholderScreen } from '../screens/AddTabPlaceholderScreen';
import { SavedScreen } from '../screens/SavedScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { HomeNavigator } from './HomeNavigator';
import { ProfileNavigator } from './ProfileNavigator';
import type { AppTabsParamList, RootStackParamList } from '../types/navigation';
import { TAB_STRINGS } from '../utils/constants';

const Tab = createBottomTabNavigator<AppTabsParamList>();

export function TabNavigator(): React.JSX.Element {
  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <CustomBottomTabBar {...props} />}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeNavigator}
        options={{ title: TAB_STRINGS.home, tabBarLabel: TAB_STRINGS.home }}
      />
      <Tab.Screen
        name="SearchTab"
        component={SearchScreen}
        options={{ title: TAB_STRINGS.search, tabBarLabel: TAB_STRINGS.search }}
      />
      <Tab.Screen
        name="AddTab"
        component={AddTabPlaceholderScreen}
        listeners={({ navigation }) => ({
          tabPress: (event) => {
            event.preventDefault();
            const rootNavigation = navigation.getParent<NativeStackNavigationProp<RootStackParamList>>();
            rootNavigation?.navigate('AddReviewModal');
          },
        })}
        options={{ title: TAB_STRINGS.add, tabBarLabel: TAB_STRINGS.add }}
      />
      <Tab.Screen
        name="SavedTab"
        component={SavedScreen}
        options={{ title: TAB_STRINGS.saved, tabBarLabel: TAB_STRINGS.saved }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileNavigator}
        options={{ title: TAB_STRINGS.profile, tabBarLabel: TAB_STRINGS.profile }}
      />
    </Tab.Navigator>
  );
}
