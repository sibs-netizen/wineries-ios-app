import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { FlatList, Image, Pressable, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppScreen } from '../components/ui/AppScreen';
import { AppText } from '../components/ui/AppText';
import { WinePostCard, type WinePostCardProps } from '../components/composed/WinePostCard';
import { colors, componentMetrics, spacing } from '../theme';
import type { HomeStackParamList } from '../types/navigation';
import { APP_STRINGS } from '../utils/constants';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeFeed'>;

interface FeedPost {
  id: string;
  author: WinePostCardProps['author'];
  imageSource: WinePostCardProps['imageSource'];
  wine: WinePostCardProps['wine'];
  caption: WinePostCardProps['caption'];
  commentsLabel: string;
  timestampLabel: string;
  translationLabel: string;
}

const STRINGS = {
  heroTitle: 'Wine Community Feed',
  heroSubtitle: 'Sip, share, repeat - see what wine lovers are buzzing about.',
  seeMore: 'SEE MORE',
  create: 'Create post',
  likes: 'View likes',
  profile: 'Open profile',
} as const;

const HERO_IMAGE = {
  uri: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=1200&q=80',
} as const;

const FEED_POSTS: ReadonlyArray<FeedPost> = [
  {
    id: 'post-pinot',
    author: {
      name: 'Wine_Connoisseur25',
      location: 'Haut Cabriere',
      avatarSource: {
        uri: 'https://images.unsplash.com/photo-1615109398623-88346a601842?auto=format&fit=crop&w=96&q=80',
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
      lead: 'Wine_Connoisseur25',
      body: 'Absolutely loved the Pinot Noir Reserve - elegant, smooth, and bursting with cherry spice and earthy notes. A standout sip with real depth.',
      hashtags: '#PinotNoir #WineLover',
    },
    commentsLabel: 'View all 200 comments',
    timestampLabel: '12 hours ago',
    translationLabel: 'See Translation',
  },
  {
    id: 'post-sauv',
    author: {
      name: 'John_Doe23',
      location: 'Steenberg',
      avatarSource: {
        uri: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=96&q=80',
      },
    },
    imageSource: {
      uri: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?auto=format&fit=crop&w=900&q=80',
    },
    wine: {
      name: 'Black Swan Sauvignon Blanc',
      year: '2022',
      rating: '4.5',
    },
    caption: {
      lead: 'John_Doe23',
      body: 'Totally obsessed with Black Swan Sauvignon Blanc - crisp, zesty, and bursting with citrus and tropical vibes. Super refreshing with a clean finish.',
      hashtags: '#SauvBlanc #CrispAndCool',
    },
    commentsLabel: 'View all 50 comments',
    timestampLabel: '24 hours ago',
    translationLabel: 'See Translation',
  },
] as const;

export function HomeFeedScreen(_props: Props): React.JSX.Element {
  return (
    <AppScreen contentStyle={styles.screenContent} edges={['top', 'left', 'right']}>
      <FlatList
        data={FEED_POSTS}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<HomeFeedHeader />}
        renderItem={({ item }) => (
          <WinePostCard
            author={item.author}
            bookmarked={false}
            caption={item.caption}
            commentsLabel={item.commentsLabel}
            id={item.id}
            imageSource={item.imageSource}
            liked={false}
            onBookmarkPress={() => undefined}
            onCommentPress={() => undefined}
            onLikePress={() => undefined}
            onMorePress={() => undefined}
            onSharePress={() => undefined}
            timestampLabel={item.timestampLabel}
            translationLabel={item.translationLabel}
            wine={item.wine}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
      />
    </AppScreen>
  );
}

function HomeFeedHeader(): React.JSX.Element {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.topBar}>
        <AppText style={styles.brandText} variant="h2Card">
          {APP_STRINGS.appName}
        </AppText>
        <View style={styles.topBarActions}>
          <Pressable accessibilityLabel={STRINGS.create} style={styles.iconButton}>
            <MaterialCommunityIcons
              color={colors.primary}
              name="plus-box-outline"
              size={componentMetrics.homeFeed.topBarIconSize}
            />
          </Pressable>
          <Pressable accessibilityLabel={STRINGS.likes} style={styles.iconButton}>
            <MaterialCommunityIcons
              color={colors.primary}
              name="heart-outline"
              size={componentMetrics.homeFeed.topBarIconSize}
            />
          </Pressable>
          <Pressable accessibilityLabel={STRINGS.profile} style={styles.iconButton}>
            <MaterialCommunityIcons
              color={colors.primary}
              name="account-circle-outline"
              size={componentMetrics.homeFeed.topBarIconSize}
            />
          </Pressable>
        </View>
      </View>

      <View style={styles.heroContainer}>
        <Image source={HERO_IMAGE} style={styles.heroImage} />
        <View style={styles.seeMoreContainer}>
          <AppText color={colors.primary} style={styles.seeMoreLabel} variant="wineCardAuthor">
            {STRINGS.seeMore}
          </AppText>
          <MaterialCommunityIcons color={colors.primary} name="arrow-down" size={18} />
        </View>
        <LinearGradient
          colors={[colors.accentSoft, colors.accentGlow]}
          style={styles.heroOverlay}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <AppText style={styles.heroTitle} variant="h2Card">
            {STRINGS.heroTitle}
          </AppText>
          <AppText style={styles.heroSubtitle} variant="bodyStrong">
            {STRINGS.heroSubtitle}
          </AppText>
        </LinearGradient>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContent: {
    backgroundColor: colors.bgCanvas,
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  separator: {
    height: spacing.xs,
  },
  headerContainer: {
    backgroundColor: colors.bgCanvas,
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    height: componentMetrics.homeFeed.topBarHeight,
    justifyContent: 'space-between',
    paddingHorizontal: componentMetrics.homeFeed.topBarHorizontalPadding,
  },
  brandText: {
    color: colors.primary,
    fontSize: componentMetrics.homeFeed.brandFontSize,
    lineHeight: componentMetrics.homeFeed.brandLineHeight,
  },
  topBarActions: {
    alignItems: 'center',
    columnGap: componentMetrics.homeFeed.topBarActionsGap,
    flexDirection: 'row',
  },
  iconButton: {
    alignItems: 'center',
    height: componentMetrics.homeFeed.topBarActionTouchSize,
    justifyContent: 'center',
    width: componentMetrics.homeFeed.topBarActionTouchSize,
  },
  heroContainer: {
    height: componentMetrics.homeFeed.heroHeight,
    position: 'relative',
  },
  heroImage: {
    height: componentMetrics.homeFeed.heroHeight,
    resizeMode: 'cover',
    width: '100%',
  },
  seeMoreContainer: {
    alignItems: 'center',
    backgroundColor: colors.bgCanvas,
    bottom: componentMetrics.homeFeed.seeMoreBottomInset,
    left: componentMetrics.homeFeed.seeMoreLeftInset,
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    position: 'absolute',
    width: componentMetrics.homeFeed.seeMoreWidth,
  },
  seeMoreLabel: {
    letterSpacing: 0.6,
    transform: [{ rotate: '-90deg' }],
    width: componentMetrics.homeFeed.seeMoreLabelWidth,
  },
  heroOverlay: {
    borderRadius: componentMetrics.homeFeed.heroOverlayRadius,
    bottom: componentMetrics.homeFeed.heroOverlayBottomInset,
    left: componentMetrics.homeFeed.heroOverlayHorizontalInset,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    position: 'absolute',
    right: componentMetrics.homeFeed.heroOverlayHorizontalInset,
  },
  heroTitle: {
    color: colors.textInverse,
    fontSize: componentMetrics.homeFeed.heroTitleFontSize,
    lineHeight: componentMetrics.homeFeed.heroTitleLineHeight,
  },
  heroSubtitle: {
    color: colors.primary,
    fontSize: componentMetrics.homeFeed.heroSubtitleFontSize,
    lineHeight: componentMetrics.homeFeed.heroSubtitleLineHeight,
    marginTop: spacing.xs,
  },
});
