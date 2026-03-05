import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, spacing } from '../../theme';
import { AppText } from '../ui/AppText';

interface SectionCardProps {
  title: string;
  description: string;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

export function SectionCard({
  title,
  description,
  style,
  children,
}: SectionCardProps): React.JSX.Element {
  return (
    <View style={[styles.card, style]}>
      <AppText variant="title">{title}</AppText>
      <AppText variant="body" color={colors.textSecondary} style={styles.description}>
        {description}
      </AppText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.lg,
    backgroundColor: colors.surfaceWhite,
    gap: spacing.sm,
  },
  description: {
    marginTop: spacing.xs,
  },
});
