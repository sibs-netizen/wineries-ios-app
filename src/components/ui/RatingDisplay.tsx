import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { AppText } from './AppText';
import { colors, componentMetrics, typography } from '../../theme';

export type RatingDisplayVariant = 'badge' | 'stars';
export type RatingDisplayTone = 'light' | 'dark';

export interface RatingDisplayProps {
  value: number;
  variant?: RatingDisplayVariant;
  tone?: RatingDisplayTone;
  max?: number;
  editable?: boolean;
  showValue?: boolean;
  onChange?: (nextValue: number) => void;
  style?: StyleProp<ViewStyle>;
}

export function RatingDisplay({
  value,
  variant = 'badge',
  tone = 'light',
  max = 5,
  editable = false,
  showValue = true,
  onChange,
  style,
}: RatingDisplayProps): React.JSX.Element {
  if (variant === 'stars') {
    return (
      <View style={[styles.starsContainer, style]}>
        <View style={styles.starsRow}>
          {Array.from({ length: max }, (_, index) => {
            const starIndex = index + 1;
            const iconName = getStarIconName(value, starIndex);
            const starColor =
              iconName === 'star-outline'
                ? tone === 'dark'
                  ? colors.textInverseMuted
                  : colors.textSecondary
                : tone === 'dark'
                  ? colors.textInverse
                  : colors.primary;

            if (!editable) {
              return (
                <View key={`star-${starIndex}`} style={styles.starSlot}>
                  <MaterialCommunityIcons
                    color={starColor}
                    name={iconName}
                    size={componentMetrics.rating.starSize}
                  />
                </View>
              );
            }

            return (
              <Pressable
                accessibilityLabel={`Set rating to ${starIndex}`}
                accessibilityRole="button"
                key={`star-${starIndex}`}
                onPress={() => onChange?.(starIndex)}
                style={styles.starButton}
              >
                <MaterialCommunityIcons
                  color={starColor}
                  name={iconName}
                  size={componentMetrics.rating.starSize}
                />
              </Pressable>
            );
          })}
        </View>
        {showValue ? (
          <AppText
            color={tone === 'dark' ? colors.textInverseMuted : colors.textSecondary}
            style={styles.starsValue}
            variant="ratingValue"
          >
            {formatRatingValue(value, false)}
          </AppText>
        ) : null}
      </View>
    );
  }

  return (
    <View style={[styles.badge, style]}>
      <MaterialCommunityIcons
        color={colors.textInverse}
        name="star"
        size={componentMetrics.rating.badgeStarSize}
      />
      <AppText color={colors.textInverse} style={styles.badgeText} variant="ratingBadge">
        {formatRatingValue(value, true)}
      </AppText>
    </View>
  );
}

function getStarIconName(value: number, index: number): keyof typeof MaterialCommunityIcons.glyphMap {
  if (value >= index) {
    return 'star';
  }

  if (value >= index - 0.5) {
    return 'star-half-full';
  }

  return 'star-outline';
}

function formatRatingValue(value: number, useFixedPrecision: boolean): string {
  if (useFixedPrecision) {
    return value.toFixed(1);
  }

  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    backgroundColor: colors.accentBright,
    borderRadius: componentMetrics.rating.badgeRadius,
    columnGap: componentMetrics.rating.badgeGap,
    flexDirection: 'row',
    height: componentMetrics.rating.badgeHeight,
    justifyContent: 'center',
    minWidth: componentMetrics.rating.badgeMinWidth,
    paddingHorizontal: componentMetrics.rating.badgeHorizontalPadding,
  },
  badgeText: {
    ...typography.ratingBadge,
  },
  starsContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    columnGap: componentMetrics.rating.starsValueGap,
  },
  starsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    columnGap: componentMetrics.rating.starsGap,
  },
  starSlot: {
    alignItems: 'center',
    height: componentMetrics.rating.starTouchSize,
    justifyContent: 'center',
    width: componentMetrics.rating.starTouchSize,
  },
  starButton: {
    alignItems: 'center',
    height: componentMetrics.rating.starTouchSize,
    justifyContent: 'center',
    width: componentMetrics.rating.starTouchSize,
  },
  starsValue: {
    ...typography.ratingValue,
  },
});
