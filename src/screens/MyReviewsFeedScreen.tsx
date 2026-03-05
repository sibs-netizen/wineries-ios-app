import type { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppScreen } from '../components/ui/AppScreen';
import { AppText } from '../components/ui/AppText';
import { AppChip } from '../components/ui/AppChip';
import { WinePostCard, type WinePostCardProps } from '../components/composed/WinePostCard';
import { colors, spacing } from '../theme';
import type { ProfileStackParamList, RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<ProfileStackParamList, 'MyReviewsFeed'>;

interface ReviewFilter {
  key: string;
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  selected: boolean;
}

interface ReviewPost {
  id: string;
  author: WinePostCardProps['author'];
  imageSource: WinePostCardProps['imageSource'];
  wine: WinePostCardProps['wine'];
  caption: WinePostCardProps['caption'];
}

const STRINGS = {
  heading: 'YOUR WINERY REVIEWS',
  searchPlaceholder: 'Search for wine, winery, or review\nyou’ve posted...',
  searchNow: 'SEARCH NOW',
  comments: 'View all 15 comments',
  timestamp: '12 hours ago',
  translation: 'See Translation',
  addReview: 'Add Review',
} as const;

const FILTERS: ReadonlyArray<ReviewFilter> = [
  {
    key: 'all',
    label: 'All posts',
    icon: 'plus-box-outline',
    selected: true,
  },
  {
    key: 'public',
    label: 'Public posts',
    icon: 'eye-outline',
    selected: false,
  },
  {
    key: 'private',
    label: 'Private posts',
    icon: 'lock-outline',
    selected: false,
  },
] as const;

const REVIEW_POSTS: ReadonlyArray<ReviewPost> = [
  {
    id: 'review-1',
    author: {
      name: 'Riaan du Toit',
      location: '@Riaan_du_toit',
      avatarSource: {
        uri: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=96&q=80',
      },
    },
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=900&q=80',
    },
    wine: {
      name: 'Pinot Noir Reserve',
      year: '2022',
      rating: '4.9',
    },
    caption: {
      lead: '@Riaan_du_toit',
      body: 'Loved the Syrah Estate Blend - rich, bold, and perfectly balanced with dark berry, black pepper, and a hint of oak.',
      hashtags: '#Syrah #RedWineMagic',
    },
  },
  {
    id: 'review-2',
    author: {
      name: 'Riaan du Toit',
      location: '@Riaan_du_toit',
      avatarSource: {
        uri: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=96&q=80',
      },
    },
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?auto=format&fit=crop&w=900&q=80',
    },
    wine: {
      name: 'Cabernet Reserve',
      year: '2021',
      rating: '4.6',
    },
    caption: {
      lead: '@Riaan_du_toit',
      body: 'Blackcurrant and cedar notes with a smooth finish. Perfect for slow evenings and steak pairings.',
      hashtags: '#Cabernet #CellarFind',
    },
  },
] as const;

export function MyReviewsFeedScreen({ navigation }: Props): React.JSX.Element {
  const rootNavigation = navigation.getParent<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <AppScreen contentStyle={styles.content} edges={['left', 'right']}>
      <FlatList
        data={REVIEW_POSTS}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <View style={styles.heroSection}>
              <AppText color={colors.textInverse} style={styles.heading} variant="h1Section">
                {STRINGS.heading}
              </AppText>
              <Pressable accessibilityRole="button" onPress={() => undefined} style={styles.searchPanel}>
                <AppText color={colors.textInverseMuted} style={styles.searchPlaceholder} variant="title">
                  {STRINGS.searchPlaceholder}
                </AppText>
                <View style={styles.searchDivider} />
                <View style={styles.searchActionRow}>
                  <AppText color={colors.textInverse} style={styles.searchNowLabel} variant="title">
                    {STRINGS.searchNow}
                  </AppText>
                  <View style={styles.searchIconCircle}>
                    <MaterialCommunityIcons color={colors.textInverse} name="magnify" size={26} />
                  </View>
                </View>
              </Pressable>
            </View>

            <View style={styles.filterRow}>
              <FlatList
                contentContainerStyle={styles.filtersContent}
                data={FILTERS}
                horizontal
                keyExtractor={(item) => item.key}
                renderItem={({ item }) => (
                  <AppChip
                    intent="primary"
                    label={item.label}
                    trailingIconName={item.icon}
                    selected={item.selected}
                    variant={item.selected ? 'filled' : 'outlined'}
                  />
                )}
                showsHorizontalScrollIndicator={false}
              />
            </View>
          </View>
        }
        ItemSeparatorComponent={() => <View style={styles.postSeparator} />}
        renderItem={({ item }) => (
          <WinePostCard
            author={item.author}
            caption={item.caption}
            commentsLabel={STRINGS.comments}
            id={item.id}
            imageSource={item.imageSource}
            onBookmarkPress={() => undefined}
            onCommentPress={() => undefined}
            onLikePress={() => undefined}
            onMorePress={() => undefined}
            onSharePress={() => undefined}
            timestampLabel={STRINGS.timestamp}
            translationLabel={STRINGS.translation}
            wine={item.wine}
          />
        )}
        ListFooterComponent={
          <Pressable
            accessibilityRole="button"
            onPress={() => rootNavigation?.navigate('AddReviewModal')}
            style={styles.addButton}
          >
            <MaterialCommunityIcons color={colors.textInverse} name="plus" size={20} />
            <AppText color={colors.textInverse} variant="buttonRegular">
              {STRINGS.addReview.toUpperCase()}
            </AppText>
          </Pressable>
        }
        showsVerticalScrollIndicator={false}
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    backgroundColor: colors.bgCanvas,
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  heroSection: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  heading: {
    color: colors.textInverse,
    textAlign: 'center',
  },
  searchPanel: {
    backgroundColor: colors.primaryDark,
    borderRadius: spacing.sm,
    marginTop: spacing.lg,
    minHeight: 190,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  searchPlaceholder: {
    color: colors.textInverseMuted,
  },
  searchDivider: {
    backgroundColor: colors.borderDark,
    height: 1,
    marginTop: spacing.lg,
  },
  searchActionRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    paddingBottom: spacing.md,
  },
  searchNowLabel: {
    color: colors.textInverse,
  },
  searchIconCircle: {
    alignItems: 'center',
    backgroundColor: colors.accentBright,
    borderRadius: 24,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  filterRow: {
    backgroundColor: colors.bgCanvas,
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  filtersContent: {
    columnGap: spacing.xs,
  },
  postSeparator: {
    height: spacing.xs,
  },
  addButton: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.accentBright,
    borderRadius: 999,
    columnGap: spacing.xs,
    flexDirection: 'row',
    marginBottom: spacing.xxxl,
    marginTop: spacing.lg,
    minHeight: 44,
    paddingHorizontal: spacing.lg,
  },
});
