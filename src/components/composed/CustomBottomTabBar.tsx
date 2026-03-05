import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { componentMetrics, colors } from '../../theme';
import type { AppTabsParamList } from '../../types/navigation';
import { TAB_STRINGS } from '../../utils/constants';

type TabRouteName = keyof AppTabsParamList;
type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

interface TabVisualSpec {
  activeIcon: IconName;
  inactiveIcon: IconName;
  label: string;
  isCenter?: boolean;
}

const TAB_SPECS: Record<TabRouteName, TabVisualSpec> = {
  HomeTab: {
    activeIcon: 'home',
    inactiveIcon: 'home-outline',
    label: TAB_STRINGS.home,
  },
  SearchTab: {
    activeIcon: 'magnify',
    inactiveIcon: 'magnify',
    label: TAB_STRINGS.search,
  },
  AddTab: {
    activeIcon: 'plus-box-outline',
    inactiveIcon: 'plus-box-outline',
    label: TAB_STRINGS.add,
    isCenter: true,
  },
  SavedTab: {
    activeIcon: 'bookmark',
    inactiveIcon: 'bookmark-outline',
    label: TAB_STRINGS.saved,
  },
  ProfileTab: {
    activeIcon: 'account-circle',
    inactiveIcon: 'account-circle-outline',
    label: TAB_STRINGS.profile,
  },
};

export function CustomBottomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, componentMetrics.bottomTab.minBottomInset);

  return (
    <View style={[styles.container, { paddingBottom: bottomInset }]}>
      <View style={styles.row}>
        {state.routes.map((route, index) => {
          const routeName = route.name as TabRouteName;
          const spec = TAB_SPECS[routeName];
          const descriptor = descriptors[route.key];
          const isFocused = state.index === index;
          const iconName = isFocused ? spec.activeIcon : spec.inactiveIcon;
          const iconColor = isFocused ? colors.primary : colors.textTertiary;
          const iconSize = spec.isCenter
            ? componentMetrics.bottomTab.addIconSize
            : componentMetrics.bottomTab.iconSize;

          const onPress = () => {
            const tabPressEvent = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !tabPressEvent.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <Pressable
              accessibilityLabel={descriptor.options.tabBarAccessibilityLabel ?? spec.label}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : undefined}
              key={route.key}
              onLongPress={onLongPress}
              onPress={onPress}
              style={styles.tabButton}
              testID={descriptor.options.tabBarButtonTestID}
            >
              <MaterialCommunityIcons color={iconColor} name={iconName} size={iconSize} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.bgSurfaceAlt,
    borderTopColor: colors.primary,
    borderTopWidth: componentMetrics.bottomTab.borderTopWidth,
    paddingTop: componentMetrics.bottomTab.topPadding,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    height: componentMetrics.bottomTab.rowHeight,
    justifyContent: 'space-between',
    paddingHorizontal: componentMetrics.bottomTab.horizontalPadding,
  },
  tabButton: {
    alignItems: 'center',
    height: componentMetrics.bottomTab.itemHitSize,
    justifyContent: 'center',
    width: componentMetrics.bottomTab.itemHitSize,
  },
});
