import { StatusBar } from 'expo-status-bar';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, StyleSheet, View } from 'react-native';
import { AppButton } from '../components/ui/AppButton';
import { AppChip } from '../components/ui/AppChip';
import { AppScreen } from '../components/ui/AppScreen';
import { AppText } from '../components/ui/AppText';
import { RatingDisplay } from '../components/ui/RatingDisplay';
import { colors, spacing } from '../theme';
import type { ProfileStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<ProfileStackParamList, 'WineComparisonResults'>;

interface MetricRow {
  key: string;
  label: string;
  leftValue: string;
  rightValue: string;
  winner: 'left' | 'right' | 'draw';
}

const STRINGS = {
  heading: 'COMPARISON\nRESULTS',
  wineOneTitle: 'Pinot Noir Reserve',
  wineTwoTitle: 'Cabernet Reserve',
  wineOneYear: '2022',
  wineTwoYear: '2021',
  summary: 'Pinot Noir Reserve wins this round with stronger balance and food pairing versatility.',
  compareAgain: 'Compare Again',
  backProfile: 'Back to Profile',
} as const;

const METRICS: ReadonlyArray<MetricRow> = [
  {
    key: 'body',
    label: 'Body',
    leftValue: 'Medium',
    rightValue: 'Full',
    winner: 'right',
  },
  {
    key: 'acidity',
    label: 'Acidity',
    leftValue: 'High',
    rightValue: 'Medium',
    winner: 'left',
  },
  {
    key: 'foodPairing',
    label: 'Pairing',
    leftValue: 'Very flexible',
    rightValue: 'Best with red meat',
    winner: 'left',
  },
] as const;

export function WineComparisonResultsScreen({ navigation }: Props): React.JSX.Element {
  return (
    <AppScreen scroll>
      <StatusBar style="light" />
      <View style={styles.container}>
        <AppText color={colors.textInverse} style={styles.heading} variant="h1Section">
          {STRINGS.heading}
        </AppText>

        <View style={styles.wineCardsRow}>
          <View style={styles.wineCard}>
            <AppText color={colors.textInverse} style={styles.wineTitle} variant="title">
              {STRINGS.wineOneTitle}
            </AppText>
            <AppChip label={STRINGS.wineOneYear} tone="dark" variant="outlined" />
            <RatingDisplay tone="dark" value={4.9} variant="stars" />
          </View>

          <View style={styles.wineCard}>
            <AppText color={colors.textInverse} style={styles.wineTitle} variant="title">
              {STRINGS.wineTwoTitle}
            </AppText>
            <AppChip label={STRINGS.wineTwoYear} tone="dark" variant="outlined" />
            <RatingDisplay tone="dark" value={4.6} variant="stars" />
          </View>
        </View>

        <View style={styles.metricsPanel}>
          <FlatList
            data={METRICS}
            keyExtractor={(item) => item.key}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={styles.metricSeparator} />}
            renderItem={({ item }) => (
              <View style={styles.metricRow}>
                <View style={styles.metricValueCol}>
                  <AppText color={item.winner === 'left' ? colors.textInverse : colors.textInverseMuted} variant="bodyStrong">
                    {item.leftValue}
                  </AppText>
                </View>
                <AppText color={colors.textInverseMuted} style={styles.metricLabel} variant="caption">
                  {item.label.toUpperCase()}
                </AppText>
                <View style={styles.metricValueCol}>
                  <AppText color={item.winner === 'right' ? colors.textInverse : colors.textInverseMuted} variant="bodyStrong">
                    {item.rightValue}
                  </AppText>
                </View>
              </View>
            )}
          />
        </View>

        <View style={styles.summaryPanel}>
          <AppText color={colors.textInverse} variant="bodyStrong">
            {STRINGS.summary}
          </AppText>
        </View>

        <View style={styles.actions}>
          <AppButton
            label={STRINGS.compareAgain}
            onPress={() => navigation.navigate('WineComparisonStepOne')}
            size="regular"
            variant="primary"
          />
          <AppButton
            label={STRINGS.backProfile}
            onPress={() => navigation.navigate('ProfileHeader')}
            size="regular"
            variant="outline"
          />
        </View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    borderRadius: spacing.sm,
    gap: spacing.lg,
    marginHorizontal: -spacing.lg,
    marginVertical: -spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  heading: {
    color: colors.textInverse,
  },
  wineCardsRow: {
    columnGap: spacing.xs,
    flexDirection: 'row',
  },
  wineCard: {
    backgroundColor: colors.primaryDark,
    borderRadius: spacing.sm,
    flex: 1,
    gap: spacing.sm,
    minHeight: 180,
    padding: spacing.md,
  },
  wineTitle: {
    color: colors.textInverse,
    fontSize: 20,
    lineHeight: 26,
  },
  metricsPanel: {
    backgroundColor: colors.primaryDark,
    borderRadius: spacing.sm,
    padding: spacing.md,
  },
  metricSeparator: {
    height: spacing.sm,
  },
  metricRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  metricValueCol: {
    flex: 1,
  },
  metricLabel: {
    color: colors.textInverseMuted,
    textAlign: 'center',
    width: 110,
  },
  summaryPanel: {
    backgroundColor: colors.primaryDark,
    borderRadius: spacing.sm,
    padding: spacing.md,
  },
  actions: {
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
});
