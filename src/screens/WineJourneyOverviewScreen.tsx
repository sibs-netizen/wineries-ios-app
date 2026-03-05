import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, Image, Pressable, StyleSheet, View } from 'react-native';
import { AppScreen } from '../components/ui/AppScreen';
import { AppText } from '../components/ui/AppText';
import { colors, spacing } from '../theme';
import type { ProfileStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<ProfileStackParamList, 'WineJourneyOverview'>;
type JourneyDestination = 'WineJourneyOverview' | 'FavouriteWinesAndRegions' | 'MyReviewsFeed';
type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

interface JourneyNavItem {
  key: string;
  iconName: IconName;
  label: string;
  route: JourneyDestination;
  active: boolean;
}

const STRINGS = {
  heading: 'YOUR WINE JOURNEY',
  wineriesVisited: 'Wineries you’ve visited',
  count: '15',
} as const;

const JOURNEY_IMAGE = {
  uri: 'https://images.unsplash.com/photo-1464638681273-0962e9b53566?auto=format&fit=crop&w=1400&q=80',
} as const;

const JOURNEY_NAV_ITEMS: ReadonlyArray<JourneyNavItem> = [
  {
    key: 'visited',
    iconName: 'glass-wine',
    label: 'WINERIES\nVISITED',
    route: 'WineJourneyOverview',
    active: true,
  },
  {
    key: 'favourites',
    iconName: 'heart-outline',
    label: 'FAVOURITE\nWINES',
    route: 'FavouriteWinesAndRegions',
    active: false,
  },
  {
    key: 'reviews',
    iconName: 'bookmark-outline',
    label: 'YOUR\nREVIEWS',
    route: 'MyReviewsFeed',
    active: false,
  },
] as const;

export function WineJourneyOverviewScreen({ navigation }: Props): React.JSX.Element {
  return (
    <AppScreen contentStyle={styles.content} edges={['left', 'right']}>
      <StatusBar style="light" />

      <AppText color={colors.textInverse} style={styles.heading} variant="h1Section">
        {STRINGS.heading}
      </AppText>

      <FlatList
        contentContainerStyle={styles.navListContent}
        data={JOURNEY_NAV_ITEMS}
        horizontal
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <Pressable accessibilityRole="button" onPress={() => navigation.navigate(item.route)} style={styles.navItem}>
            <MaterialCommunityIcons
              color={item.active ? colors.textInverse : colors.primaryDark}
              name={item.iconName}
              size={28}
            />
            <AppText
              color={item.active ? colors.textInverse : colors.primaryDark}
              style={styles.navLabel}
              variant="buttonRegular"
            >
              {item.label}
            </AppText>
            <View style={[styles.navIndicator, item.active ? styles.navIndicatorActive : undefined]} />
          </Pressable>
        )}
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
      />

      <View style={styles.cardContainer}>
        <Image source={JOURNEY_IMAGE} style={styles.cardImage} />
        <AppText color={colors.textInverse} style={styles.count} variant="displayHero">
          {STRINGS.count}
        </AppText>

        <View style={styles.cardFooter}>
          <AppText color={colors.textInverse} style={styles.cardFooterLabel} variant="title">
            {STRINGS.wineriesVisited}
          </AppText>
        </View>

        <View style={styles.addButtonWrap}>
          <Pressable accessibilityRole="button" onPress={() => undefined} style={styles.addButton}>
            <MaterialCommunityIcons color={colors.textInverse} name="plus" size={26} />
          </Pressable>
        </View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  heading: {
    color: colors.textInverse,
  },
  navListContent: {
    justifyContent: 'space-between',
    width: '100%',
  },
  navItem: {
    alignItems: 'center',
    flex: 1,
    minWidth: 100,
  },
  navLabel: {
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  navIndicator: {
    backgroundColor: colors.primaryDark,
    height: 1,
    marginTop: spacing.xs,
    width: '100%',
  },
  navIndicatorActive: {
    backgroundColor: colors.accentBright,
  },
  cardContainer: {
    backgroundColor: colors.primaryDark,
    borderRadius: spacing.sm,
    marginTop: spacing.xl,
    overflow: 'hidden',
  },
  cardImage: {
    height: 190,
    width: '100%',
  },
  count: {
    alignSelf: 'center',
    color: colors.textInverse,
    fontSize: 92,
    left: 0,
    lineHeight: 100,
    position: 'absolute',
    top: 44,
  },
  cardFooter: {
    alignItems: 'center',
    borderTopColor: colors.borderDark,
    borderTopWidth: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  cardFooterLabel: {
    color: colors.textInverse,
    textAlign: 'center',
  },
  addButtonWrap: {
    alignItems: 'center',
    paddingBottom: spacing.lg,
    paddingTop: spacing.md,
  },
  addButton: {
    alignItems: 'center',
    backgroundColor: colors.accentBright,
    borderRadius: 28,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
});
