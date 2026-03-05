import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, Image, StyleSheet, View } from 'react-native';
import { AppButton } from '../components/ui/AppButton';
import { AppChip } from '../components/ui/AppChip';
import { AppScreen } from '../components/ui/AppScreen';
import { AppText } from '../components/ui/AppText';
import { colors, spacing } from '../theme';
import type { ProfileStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<ProfileStackParamList, 'WineCellar'>;

interface CellarWine {
  id: string;
  name: string;
  varietal: string;
  year: string;
  imageUri: string;
}

const STRINGS = {
  heading: 'YOUR WINE CELLAR',
  listForSale: 'List This Wine for Sale',
  sellNow: 'Sell Now',
  addToCellar: 'Add Wine To Cellar',
  empty: 'No wines in your cellar yet.',
} as const;

const CELLAR_WINES: ReadonlyArray<CellarWine> = [
  {
    id: 'de-grendel',
    name: 'De Grendel\nShiraz',
    varietal: 'Merlot',
    year: '2022',
    imageUri: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'haut-cabriere',
    name: 'Haut Cabriere Pinot\nNoir Reserve',
    varietal: 'Pinot Noir',
    year: '2021',
    imageUri: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&w=500&q=80',
  },
] as const;

export function WineCellarScreen(_props: Props): React.JSX.Element {
  return (
    <AppScreen contentStyle={styles.content} edges={['left', 'right']}>
      <StatusBar style="light" />
      <FlatList
        data={CELLAR_WINES}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <AppText color={colors.textInverse} variant="bodyStrong">
              {STRINGS.empty}
            </AppText>
          </View>
        }
        ListHeaderComponent={
          <AppText color={colors.textInverse} style={styles.heading} variant="h1Section">
            {STRINGS.heading}
          </AppText>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <AppButton
              label={STRINGS.addToCellar}
              onPress={() => undefined}
              size="regular"
              variant="primary"
            />
          </View>
        }
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <View style={styles.cellarCard}>
            <View style={styles.iconBadge}>
              <MaterialCommunityIcons color={colors.primary} name="glass-wine" size={20} />
            </View>

            <View style={styles.cardTopRow}>
              <View style={styles.cardTextCol}>
                <AppText color={colors.textInverse} style={styles.wineName} variant="h2Card">
                  {item.name}
                </AppText>
                <View style={styles.tagsRow}>
                  <AppChip label={item.varietal} tone="dark" variant="outlined" />
                  <AppChip label={item.year} tone="dark" variant="outlined" />
                </View>
              </View>
              <Image source={{ uri: item.imageUri }} style={styles.bottleImage} />
            </View>

            <View style={styles.cardDivider} />

            <View style={styles.cardBottomRow}>
              <AppText color={colors.textInverse} style={styles.saleText} variant="subtitle">
                {STRINGS.listForSale}
              </AppText>
              <AppButton label={STRINGS.sellNow} onPress={() => undefined} size="regular" variant="outline" />
            </View>
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  listContent: {
    paddingBottom: spacing.md,
  },
  heading: {
    color: colors.textInverse,
    marginBottom: spacing.md,
  },
  separator: {
    height: spacing.md,
  },
  cellarCard: {
    backgroundColor: colors.primaryDark,
    borderRadius: spacing.sm,
    overflow: 'hidden',
    paddingTop: spacing.lg,
  },
  iconBadge: {
    alignItems: 'center',
    backgroundColor: colors.bgCanvas,
    borderRadius: 22,
    height: 44,
    justifyContent: 'center',
    left: spacing.lg,
    position: 'absolute',
    top: -spacing.sm,
    width: 44,
    zIndex: 1,
  },
  cardTopRow: {
    flexDirection: 'row',
    minHeight: 170,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  cardTextCol: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  wineName: {
    color: colors.textInverse,
    fontSize: 34,
    lineHeight: 40,
  },
  tagsRow: {
    columnGap: spacing.xs,
    flexDirection: 'row',
    marginTop: spacing.sm,
  },
  bottleImage: {
    alignSelf: 'flex-end',
    borderRadius: spacing.xs,
    height: 130,
    width: 90,
  },
  cardDivider: {
    backgroundColor: colors.primaryDarker,
    height: 1,
  },
  cardBottomRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 88,
    paddingHorizontal: spacing.lg,
  },
  saleText: {
    color: colors.textInverse,
    flex: 1,
    marginRight: spacing.sm,
  },
  footer: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xxl,
  },
});
