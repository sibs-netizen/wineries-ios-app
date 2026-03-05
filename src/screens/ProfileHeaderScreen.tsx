import type { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { FlatList, Image, Pressable, StyleSheet, View } from 'react-native';
import { AppButton } from '../components/ui/AppButton';
import { AppScreen } from '../components/ui/AppScreen';
import { AppText } from '../components/ui/AppText';
import { useAuth } from '../hooks/useAuth';
import { colors, componentMetrics, spacing, typography } from '../theme';
import type { ProfileStackParamList, RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<ProfileStackParamList, 'ProfileHeader'>;
type ProfileDestination = Exclude<keyof ProfileStackParamList, 'ProfileHeader'>;
type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

interface ProfileRouteTile {
  key: string;
  label: string;
  iconName: IconName;
  route: ProfileDestination;
}

const STRINGS = {
  fullName: 'Riaan du Toit',
  username: 'Riaan_du_toit',
  location: 'Cape Town, South Africa',
  email: 'riaandutoit90@gmail.com',
  posts: 'Posts',
  followers: 'Followers',
  following: 'Following',
  postsValue: '150',
  followersValue: '100k',
  followingValue: '10k',
  signOut: 'Sign Out',
  addReview: 'Add Review',
} as const;

const PROFILE_IMAGE = {
  uri: 'https://images.unsplash.com/photo-1516594798947-e65505dbb29d?auto=format&fit=crop&w=1200&q=80',
} as const;

const AVATAR_IMAGE = {
  uri: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=300&q=80',
} as const;

const PROFILE_DESTINATIONS: ReadonlyArray<ProfileRouteTile> = [
  {
    key: 'journey',
    label: 'Your Wine Journey',
    iconName: 'glass-wine',
    route: 'WineJourneyOverview',
  },
  {
    key: 'favourites',
    label: 'Favourite Wines & Regions',
    iconName: 'heart-outline',
    route: 'FavouriteWinesAndRegions',
  },
  {
    key: 'cellar',
    label: 'Your Wine Cellar',
    iconName: 'bottle-wine-outline',
    route: 'WineCellar',
  },
  {
    key: 'pairing',
    label: 'Wine Pairing Suggestions',
    iconName: 'silverware-fork-knife',
    route: 'WinePairing',
  },
  {
    key: 'reviews',
    label: 'Your Winery Reviews',
    iconName: 'message-text-outline',
    route: 'MyReviewsFeed',
  },
  {
    key: 'comparison',
    label: 'Wine Comparison Tool',
    iconName: 'scale-balance',
    route: 'WineComparisonStepOne',
  },
] as const;

export function ProfileHeaderScreen({ navigation }: Props): React.JSX.Element {
  const { signOut } = useAuth();
  const rootNavigation = navigation.getParent<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <AppScreen contentStyle={styles.content} edges={['left', 'right']}>
      <FlatList
        data={PROFILE_DESTINATIONS}
        keyExtractor={(item) => item.key}
        ListHeaderComponent={
          <View>
            <View style={styles.heroContainer}>
              <Image source={PROFILE_IMAGE} style={styles.heroImage} />
              <View style={styles.profileCard}>
                <View style={styles.avatarRing}>
                  <Image source={AVATAR_IMAGE} style={styles.avatarImage} />
                </View>
                <AppText color={colors.textInverse} style={styles.name} variant="h2Card">
                  {STRINGS.fullName}
                </AppText>
                <View style={styles.metaRow}>
                  <MaterialCommunityIcons color={colors.textInverse} name="map-marker-outline" size={18} />
                  <AppText color={colors.textInverse} style={styles.metaText} variant="bodyStrong">
                    {STRINGS.location}
                  </AppText>
                </View>
                <View style={styles.metaRow}>
                  <MaterialCommunityIcons color={colors.textInverse} name="email-outline" size={18} />
                  <AppText color={colors.textInverse} style={styles.metaText} variant="bodyStrong">
                    {STRINGS.email}
                  </AppText>
                </View>
              </View>
            </View>

            <View style={styles.statsRow}>
              <ProfileStat label={STRINGS.posts} value={STRINGS.postsValue} />
              <View style={styles.statsDivider} />
              <ProfileStat label={STRINGS.followers} value={STRINGS.followersValue} />
              <View style={styles.statsDivider} />
              <ProfileStat label={STRINGS.following} value={STRINGS.followingValue} />
            </View>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footerActions}>
            <AppButton
              fullWidth
              label={STRINGS.addReview}
              onPress={() => rootNavigation?.navigate('AddReviewModal')}
              size="regular"
              variant="primary"
            />
            <AppButton
              fullWidth
              label={STRINGS.signOut}
              onPress={() => {
                void signOut();
              }}
              size="regular"
              variant="outline"
            />
          </View>
        }
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.navigate(item.route)}
            style={({ pressed }) => [styles.tile, pressed ? styles.tilePressed : undefined]}
          >
            <View style={styles.tileLeft}>
              <MaterialCommunityIcons color={colors.primary} name={item.iconName} size={20} />
              <AppText style={styles.tileLabel} variant="bodyStrong">
                {item.label}
              </AppText>
            </View>
            <MaterialCommunityIcons color={colors.primary} name="chevron-right" size={22} />
          </Pressable>
        )}
        ItemSeparatorComponent={() => <View style={styles.tileSeparator} />}
        showsVerticalScrollIndicator={false}
      />
    </AppScreen>
  );
}

interface ProfileStatProps {
  label: string;
  value: string;
}

function ProfileStat({ label, value }: ProfileStatProps): React.JSX.Element {
  return (
    <View style={styles.statBlock}>
      <AppText color={colors.textPrimary} style={styles.statLabel} variant="title">
        {label}
      </AppText>
      <AppText color={colors.accent} style={styles.statValue} variant="h2Card">
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    backgroundColor: colors.bgCanvas,
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  listContent: {
    paddingBottom: spacing.xxxl,
  },
  heroContainer: {
    height: 300,
    position: 'relative',
  },
  heroImage: {
    height: 220,
    width: '100%',
  },
  profileCard: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: spacing.xs,
    left: spacing.lg,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xxl,
    position: 'absolute',
    right: spacing.lg,
    top: 150,
  },
  avatarRing: {
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: 48,
    height: 96,
    justifyContent: 'center',
    marginTop: -76,
    width: 96,
  },
  avatarImage: {
    borderColor: colors.bgCanvas,
    borderRadius: 42,
    borderWidth: 2,
    height: 84,
    width: 84,
  },
  name: {
    color: colors.textInverse,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  metaRow: {
    alignItems: 'center',
    columnGap: spacing.xs,
    flexDirection: 'row',
    marginTop: spacing.xxs,
  },
  metaText: {
    ...typography.bodyStrong,
  },
  statsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.sm,
  },
  statBlock: {
    alignItems: 'center',
    flex: 1,
  },
  statsDivider: {
    backgroundColor: colors.accent,
    height: 62,
    width: 1,
  },
  statLabel: {
    color: colors.textPrimary,
    lineHeight: 32,
  },
  statValue: {
    color: colors.accent,
    fontSize: 38,
    lineHeight: 44,
    marginTop: spacing.xxs,
  },
  tileSeparator: {
    height: spacing.sm,
  },
  tile: {
    alignItems: 'center',
    backgroundColor: colors.surfaceWhite,
    borderColor: colors.border,
    borderRadius: spacing.xs,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 56,
    paddingHorizontal: spacing.md,
  },
  tilePressed: {
    opacity: 0.82,
  },
  tileLeft: {
    alignItems: 'center',
    columnGap: spacing.sm,
    flexDirection: 'row',
    flexShrink: 1,
  },
  tileLabel: {
    color: colors.primary,
    flexShrink: 1,
  },
  footerActions: {
    gap: spacing.sm,
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
});
