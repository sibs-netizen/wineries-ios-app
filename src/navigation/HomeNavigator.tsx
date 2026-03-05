import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeFeedScreen } from '../screens/HomeFeedScreen';
import { colors, fontFamilies } from '../theme';
import type { HomeStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeNavigator(): React.JSX.Element {
  return (
    <Stack.Navigator
      initialRouteName="HomeFeed"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.bgCanvas },
      }}
    >
      <Stack.Screen name="HomeFeed" component={HomeFeedScreen} />
    </Stack.Navigator>
  );
}
