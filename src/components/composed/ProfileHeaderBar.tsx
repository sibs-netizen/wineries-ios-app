import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { AppText } from '../ui/AppText';
import { colors, componentMetrics, spacing, typography } from '../../theme';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

export interface ProfileHeaderAction {
  key: string;
  iconName: IconName;
  accessibilityLabel: string;
  onPress?: () => void;
}

export interface ProfileHeaderBarProps {
  title: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  actions?: ReadonlyArray<ProfileHeaderAction>;
  style?: StyleProp<ViewStyle>;
}

const STRINGS = {
  back: 'Go back',
} as const;

export function ProfileHeaderBar({
  title,
  showBackButton = true,
  onBackPress,
  actions = [],
  style,
}: ProfileHeaderBarProps): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.innerRow}>
        <View style={styles.leftSlot}>
          {showBackButton ? (
            <Pressable
              accessibilityLabel={STRINGS.back}
              accessibilityRole="button"
              accessibilityState={{ disabled: !onBackPress }}
              disabled={!onBackPress}
              hitSlop={spacing.xs}
              onPress={onBackPress}
              style={styles.iconButton}
            >
              <MaterialCommunityIcons
                color={colors.primary}
                name="chevron-left"
                size={componentMetrics.profileHeader.iconSize}
              />
            </Pressable>
          ) : null}
        </View>

        <View style={styles.titleSlot}>
          <AppText style={styles.title} variant="subtitle">
            {title}
          </AppText>
        </View>

        <View style={styles.rightSlot}>
          {actions.map((action) => (
            <Pressable
              accessibilityLabel={action.accessibilityLabel}
              accessibilityRole="button"
              accessibilityState={{ disabled: !action.onPress }}
              disabled={!action.onPress}
              hitSlop={spacing.xs}
              key={action.key}
              onPress={action.onPress}
              style={styles.iconButton}
            >
              <MaterialCommunityIcons
                color={colors.primary}
                name={action.iconName}
                size={componentMetrics.profileHeader.iconSize - 2}
              />
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.bgCanvas,
    borderBottomColor: colors.border,
    borderBottomWidth: 0,
  },
  innerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    height: componentMetrics.profileHeader.rowHeight,
    paddingHorizontal: componentMetrics.profileHeader.horizontalPadding,
  },
  leftSlot: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: componentMetrics.profileHeader.touchTarget,
  },
  titleSlot: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
  title: {
    ...typography.subtitle,
    color: colors.primary,
    maxWidth: componentMetrics.profileHeader.titleMaxWidth,
  },
  rightSlot: {
    alignItems: 'center',
    columnGap: componentMetrics.profileHeader.actionGap,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width:
      componentMetrics.profileHeader.actionsCount * componentMetrics.profileHeader.touchTarget +
      componentMetrics.profileHeader.actionGap,
  },
  iconButton: {
    alignItems: 'center',
    height: componentMetrics.profileHeader.touchTarget,
    justifyContent: 'center',
    width: componentMetrics.profileHeader.touchTarget,
  },
});
