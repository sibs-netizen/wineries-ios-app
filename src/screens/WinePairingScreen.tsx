import { useMemo, useState } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { AppChip } from '../components/ui/AppChip';
import { AppScreen } from '../components/ui/AppScreen';
import { AppText } from '../components/ui/AppText';
import { colors, fontFamilies, spacing, typography } from '../theme';
import type { ProfileStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<ProfileStackParamList, 'WinePairing'>;

interface PairingItem {
  id: string;
  wine: string;
  reason: string;
}

const STRINGS = {
  heading: 'WINE PAIRING\nSUGGESTIONS',
  placeholder: 'Enter your dish...',
  action: 'Find Pairings',
  empty: 'Pairing recommendations will appear here.',
  loading: 'Finding perfect pairings...',
} as const;

const DEFAULT_PAIRINGS: ReadonlyArray<PairingItem> = [
  {
    id: 'pairing-1',
    wine: 'Pinot Noir Reserve',
    reason: 'Great balance for earthy mushroom and herb dishes.',
  },
  {
    id: 'pairing-2',
    wine: 'Black Swan Sauvignon Blanc',
    reason: 'Crisp acidity cuts through rich seafood textures.',
  },
] as const;

export function WinePairingScreen(_props: Props): React.JSX.Element {
  const [dish, setDish] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const pairings = useMemo(() => {
    if (!hasSearched || !dish.trim()) {
      return [] as ReadonlyArray<PairingItem>;
    }

    return DEFAULT_PAIRINGS;
  }, [dish, hasSearched]);

  const handleFindPairings = () => {
    setIsLoading(true);
    setHasSearched(true);

    setTimeout(() => {
      setIsLoading(false);
    }, 900);
  };

  return (
    <AppScreen scroll>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardContainer}
      >
        <View style={styles.container}>
          <AppText style={styles.heading} variant="h1Section">
            {STRINGS.heading}
          </AppText>

          <View style={styles.inputPanel}>
            <TextInput
              onChangeText={setDish}
              placeholder={STRINGS.placeholder}
              placeholderTextColor={colors.textSecondary}
              style={styles.textInput}
              value={dish}
            />
            <View style={styles.panelDivider} />
            <View style={styles.panelActionRow}>
              <AppText style={styles.actionLabel} variant="title">
                {STRINGS.action.toUpperCase()}
              </AppText>
              <Pressable accessibilityRole="button" onPress={handleFindPairings} style={styles.actionButton}>
                <MaterialCommunityIcons color={colors.primary} name="arrow-right" size={30} />
              </Pressable>
            </View>
          </View>

          {isLoading ? (
            <View style={styles.feedbackState}>
              <ActivityIndicator color={colors.accentBright} size="large" />
              <AppText color={colors.textSecondary} style={styles.feedbackText} variant="bodyStrong">
                {STRINGS.loading}
              </AppText>
            </View>
          ) : (
            <FlatList
              data={pairings}
              keyExtractor={(item) => item.id}
              ListEmptyComponent={
                <View style={styles.feedbackState}>
                  <AppText color={colors.textSecondary} style={styles.feedbackText} variant="bodyStrong">
                    {STRINGS.empty}
                  </AppText>
                </View>
              }
              contentContainerStyle={styles.resultsContent}
              scrollEnabled={false}
              ItemSeparatorComponent={() => <View style={styles.resultSeparator} />}
              renderItem={({ item }) => (
                <View style={styles.resultCard}>
                  <View style={styles.resultHeader}>
                    <AppText style={styles.resultWine} variant="title">
                      {item.wine}
                    </AppText>
                    <AppChip label="Match" variant="filled" />
                  </View>
                  <AppText color={colors.textSecondary} variant="body">
                    {item.reason}
                  </AppText>
                </View>
              )}
            />
          )}
        </View>
      </KeyboardAvoidingView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },
  container: {
    gap: spacing.lg,
    paddingTop: spacing.md,
  },
  heading: {
    color: colors.accent,
  },
  inputPanel: {
    backgroundColor: colors.bgSurface,
    borderColor: colors.border,
    borderRadius: spacing.sm,
    borderWidth: 1,
    minHeight: 260,
    overflow: 'hidden',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  textInput: {
    ...typography.title,
    color: colors.textPrimary,
    fontFamily: fontFamilies.sansRegular,
    minHeight: 100,
    padding: 0,
    textAlignVertical: 'top',
  },
  panelDivider: {
    backgroundColor: colors.border,
    height: 1,
    marginTop: spacing.xs,
  },
  panelActionRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    paddingBottom: spacing.md,
  },
  actionLabel: {
    color: colors.accentBright,
  },
  actionButton: {
    alignItems: 'center',
    backgroundColor: colors.accentBright,
    borderRadius: 28,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
  resultsContent: {
    paddingTop: spacing.xs,
  },
  resultSeparator: {
    height: spacing.sm,
  },
  resultCard: {
    backgroundColor: colors.bgSurface,
    borderColor: colors.border,
    borderRadius: spacing.sm,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.md,
  },
  resultHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  resultWine: {
    color: colors.primary,
  },
  feedbackState: {
    alignItems: 'center',
    borderColor: colors.border,
    borderRadius: spacing.sm,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 120,
    padding: spacing.md,
  },
  feedbackText: {
    marginTop: spacing.xs,
    textAlign: 'center',
  },
});
