import * as React from 'react';
import { Entypo, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import {
  Image,
  Pressable,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { AppText } from '../ui/AppText';
import { RatingDisplay } from '../ui/RatingDisplay';
import { componentMetrics, colors, spacing, typography } from '../../theme';

const DEFAULT_CARD_IMAGE_FALLBACK = require('../../../assets/splash-icon.png');
const DEFAULT_AVATAR_FALLBACK = require('../../../assets/icon.png');

export interface WinePostAuthor {
  name: string;
  location: string;
  avatarSource?: ImageSourcePropType;
}

export interface WinePostWineMeta {
  name: string;
  year: string;
  rating: string;
}

export interface WinePostCaption {
  lead: string;
  body: string;
  hashtags?: string;
}

export interface WinePostCardProps {
  id: string;
  author: WinePostAuthor;
  imageSource: ImageSourcePropType;
  fallbackImageSource?: ImageSourcePropType;
  wine: WinePostWineMeta;
  caption: WinePostCaption;
  commentsLabel: string;
  timestampLabel: string;
  translationLabel: string;
  liked?: boolean;
  bookmarked?: boolean;
  onMorePress?: () => void;
  onLikePress?: () => void;
  onCommentPress?: () => void;
  onSharePress?: () => void;
  onBookmarkPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

interface WinePostCardHeaderProps {
  author: WinePostAuthor;
  onMorePress?: () => void;
}

interface WinePostWineMetaRowProps {
  wine: WinePostWineMeta;
}

interface WinePostCardActionBarProps {
  liked: boolean;
  bookmarked: boolean;
  onLikePress?: () => void;
  onCommentPress?: () => void;
  onSharePress?: () => void;
  onBookmarkPress?: () => void;
}

const STRINGS = {
  more: 'Open post options',
  like: 'Like post',
  comment: 'Comment on post',
  share: 'Share post',
  bookmark: 'Save post',
} as const;

export function WinePostCard({
  author,
  imageSource,
  fallbackImageSource = DEFAULT_CARD_IMAGE_FALLBACK,
  wine,
  caption,
  commentsLabel,
  timestampLabel,
  translationLabel,
  liked = false,
  bookmarked = false,
  onMorePress,
  onLikePress,
  onCommentPress,
  onSharePress,
  onBookmarkPress,
  style,
}: WinePostCardProps): React.JSX.Element {
  return (
    <View style={[styles.card, style]}>
      <WinePostCardHeader author={author} onMorePress={onMorePress} />
      <CardImage fallbackImageSource={fallbackImageSource} imageSource={imageSource} />
      <WinePostWineMetaRow wine={wine} />
      <View style={styles.divider} />
      <View style={styles.captionContainer}>
        <AppText style={styles.captionText} variant="wineCardBody">
          <AppText style={styles.captionLead} variant="wineCardAuthor">
            {caption.lead}
          </AppText>
          {' '}
          {caption.body}
          {caption.hashtags ? (
            <AppText style={styles.captionHashtags} variant="wineCardAuthor">
              {' '}
              {caption.hashtags}
            </AppText>
          ) : null}
        </AppText>
      </View>
      <View style={styles.metaContainer}>
        <AppText color={colors.textSecondary} style={styles.metaText} variant="wineCardMeta">
          {commentsLabel}
        </AppText>
        <AppText color={colors.textSecondary} style={styles.metaText} variant="wineCardMeta">
          {timestampLabel} | {translationLabel}
        </AppText>
      </View>
      <WinePostCardActionBar
        bookmarked={bookmarked}
        liked={liked}
        onBookmarkPress={onBookmarkPress}
        onCommentPress={onCommentPress}
        onLikePress={onLikePress}
        onSharePress={onSharePress}
      />
    </View>
  );
}

function CardImage({
  imageSource,
  fallbackImageSource,
}: {
  imageSource: ImageSourcePropType;
  fallbackImageSource: ImageSourcePropType;
}): React.JSX.Element {
  const [hasError, setHasError] = React.useState(false);

  return (
    <Image
      onError={() => setHasError(true)}
      resizeMode="cover"
      source={hasError ? fallbackImageSource : imageSource}
      style={styles.heroImage}
    />
  );
}

export function WinePostCardHeader({ author, onMorePress }: WinePostCardHeaderProps): React.JSX.Element {
  const [hasAvatarError, setHasAvatarError] = React.useState(false);

  return (
    <View style={styles.headerRow}>
      <Image
        onError={() => setHasAvatarError(true)}
        source={hasAvatarError ? DEFAULT_AVATAR_FALLBACK : author.avatarSource ?? DEFAULT_AVATAR_FALLBACK}
        style={styles.avatar}
      />
      <View style={styles.authorTextContainer}>
        <AppText style={styles.authorName} variant="wineCardAuthor">
          {author.name}
        </AppText>
        <AppText color={colors.textSecondary} style={styles.authorLocation} variant="wineCardLocation">
          {author.location}
        </AppText>
      </View>
      <Pressable
        accessibilityLabel={STRINGS.more}
        accessibilityRole="button"
        hitSlop={spacing.xs}
        onPress={onMorePress}
        style={styles.moreButton}
      >
        <Entypo color={colors.primary} name="dots-three-horizontal" size={16} />
      </Pressable>
    </View>
  );
}

export function WinePostWineMetaRow({ wine }: WinePostWineMetaRowProps): React.JSX.Element {
  return (
    <View style={styles.wineRow}>
      <View style={styles.wineTitleContainer}>
        <MaterialCommunityIcons
          color={colors.primary}
          name="glass-wine"
          size={componentMetrics.winePostCard.wineIconSize}
        />
        <AppText style={styles.wineName} variant="wineCardTitle">
          {wine.name}
        </AppText>
      </View>
      <View style={styles.badgesContainer}>
        <View style={styles.yearBadge}>
          <AppText color={colors.primary} variant="wineCardBadge">
            {wine.year}
          </AppText>
        </View>
        <View style={styles.ratingBadge}>
          <RatingDisplay value={Number(wine.rating)} variant="badge" />
        </View>
      </View>
    </View>
  );
}

export function WinePostCardActionBar({
  liked,
  bookmarked,
  onLikePress,
  onCommentPress,
  onSharePress,
  onBookmarkPress,
}: WinePostCardActionBarProps): React.JSX.Element {
  return (
    <View style={styles.actionsRow}>
      <View style={styles.leftActions}>
        <Pressable accessibilityLabel={STRINGS.like} accessibilityRole="button" onPress={onLikePress} style={styles.actionButton}>
          <MaterialCommunityIcons
            color={liked ? colors.accentBright : colors.primary}
            name={liked ? 'heart' : 'heart-outline'}
            size={componentMetrics.winePostCard.actionIconSize}
          />
        </Pressable>
        <Pressable
          accessibilityLabel={STRINGS.comment}
          accessibilityRole="button"
          onPress={onCommentPress}
          style={styles.actionButton}
        >
          <Feather color={colors.primary} name="message-circle" size={componentMetrics.winePostCard.actionIconSize - 1} />
        </Pressable>
        <Pressable accessibilityLabel={STRINGS.share} accessibilityRole="button" onPress={onSharePress} style={styles.actionButton}>
          <Feather color={colors.primary} name="send" size={componentMetrics.winePostCard.actionIconSize - 2} />
        </Pressable>
      </View>
      <Pressable
        accessibilityLabel={STRINGS.bookmark}
        accessibilityRole="button"
        onPress={onBookmarkPress}
        style={styles.actionButton}
      >
        <MaterialCommunityIcons
          color={bookmarked ? colors.accentBright : colors.primary}
          name={bookmarked ? 'bookmark' : 'bookmark-outline'}
          size={componentMetrics.winePostCard.actionIconSize - 1}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgCanvas,
  },
  headerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    height: componentMetrics.winePostCard.headerHeight,
    paddingHorizontal: componentMetrics.winePostCard.rowHorizontalPadding,
  },
  avatar: {
    backgroundColor: colors.accentSoft,
    borderRadius: componentMetrics.winePostCard.avatarSize / 2,
    height: componentMetrics.winePostCard.avatarSize,
    width: componentMetrics.winePostCard.avatarSize,
  },
  authorTextContainer: {
    flex: 1,
    marginLeft: spacing.xs,
  },
  authorName: {
    ...typography.wineCardAuthor,
    color: colors.primary,
  },
  authorLocation: {
    ...typography.wineCardLocation,
  },
  moreButton: {
    alignItems: 'center',
    height: componentMetrics.winePostCard.actionButtonSize,
    justifyContent: 'center',
    width: componentMetrics.winePostCard.actionButtonSize,
  },
  heroImage: {
    backgroundColor: colors.bgSurfaceAlt,
    height: componentMetrics.winePostCard.imageHeight,
    width: '100%',
  },
  wineRow: {
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: componentMetrics.winePostCard.rowHorizontalPadding,
    paddingVertical: componentMetrics.winePostCard.rowVerticalPadding,
  },
  wineTitleContainer: {
    alignItems: 'center',
    columnGap: componentMetrics.winePostCard.contentGap,
    flex: 1,
    flexDirection: 'row',
  },
  wineName: {
    ...typography.wineCardTitle,
    color: colors.primary,
    flexShrink: 1,
  },
  badgesContainer: {
    alignItems: 'center',
    columnGap: componentMetrics.winePostCard.contentGap,
    flexDirection: 'row',
  },
  yearBadge: {
    alignItems: 'center',
    borderColor: colors.accent,
    borderRadius: componentMetrics.winePostCard.badgeRadius,
    borderWidth: 1,
    height: componentMetrics.winePostCard.badgeHeight,
    justifyContent: 'center',
    minWidth: componentMetrics.winePostCard.yearBadgeMinWidth,
    paddingHorizontal: componentMetrics.winePostCard.badgeHorizontalPadding,
  },
  ratingBadge: {
    minWidth: componentMetrics.winePostCard.ratingBadgeMinWidth,
  },
  divider: {
    backgroundColor: colors.primary,
    height: componentMetrics.winePostCard.dividerWidth,
    marginHorizontal: componentMetrics.winePostCard.rowHorizontalPadding,
  },
  captionContainer: {
    paddingHorizontal: componentMetrics.winePostCard.rowHorizontalPadding,
    paddingTop: spacing.sm,
  },
  captionText: {
    ...typography.wineCardBody,
    color: colors.textPrimary,
  },
  captionLead: {
    ...typography.wineCardAuthor,
    color: colors.primary,
  },
  captionHashtags: {
    ...typography.wineCardAuthor,
    color: colors.accentBright,
  },
  metaContainer: {
    paddingHorizontal: componentMetrics.winePostCard.rowHorizontalPadding,
    paddingTop: spacing.xs,
    rowGap: 2,
  },
  metaText: {
    ...typography.wineCardMeta,
  },
  actionsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: componentMetrics.winePostCard.rowHorizontalPadding,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
  },
  leftActions: {
    alignItems: 'center',
    columnGap: spacing.xs,
    flexDirection: 'row',
  },
  actionButton: {
    alignItems: 'center',
    height: componentMetrics.winePostCard.actionButtonSize,
    justifyContent: 'center',
    width: componentMetrics.winePostCard.actionButtonSize,
  },
});
