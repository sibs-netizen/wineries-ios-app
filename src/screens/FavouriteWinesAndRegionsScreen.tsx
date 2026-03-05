import { MaterialCommunityIcons } from '@expo/vector-icons';
import { FlatList, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppChip, type AppChipProps } from '../components/ui/AppChip';
import { AppScreen } from '../components/ui/AppScreen';
import { AppText } from '../components/ui/AppText';
import { colors, spacing } from '../theme';
import type { ProfileStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<ProfileStackParamList, 'FavouriteWinesAndRegions'>;

interface ChipRow {
  id: string;
  data: ReadonlyArray<AppChipProps>;
}

interface FavouritePanel {
  key: string;
  title: string;
  rows: ReadonlyArray<ChipRow>;
}

const STRINGS = {
  heading: 'FAVOURITE WINES',
  favouriteWines: 'Favourite wines',
  preferredRegions: 'Preferred regions',
} as const;

const WINE_CHIP_ROWS: ReadonlyArray<ChipRow> = [
  {
    id: 'wine-row-1',
    data: [
      {
        label: 'Cabernet Sauvignon',
        intent: 'primary',
        trailingIconName: 'glass-wine',
      },
      {
        label: 'Chardonnay',
        intent: 'olive',
        trailingIconName: 'glass-wine',
      },
    ],
  },
  {
    id: 'wine-row-2',
    data: [
      {
        label: 'Merlot',
        intent: 'primary',
        trailingIconName: 'glass-wine',
      },
      {
        label: 'Pinot Noir',
        intent: 'olive',
        trailingIconName: 'glass-wine',
      },
    ],
  },
] as const;

const REGION_CHIP_ROWS: ReadonlyArray<ChipRow> = [
  {
    id: 'region-row-1',
    data: [
      {
        label: 'Stellenbosch',
        intent: 'primary',
        trailingIconName: 'map-marker-outline',
      },
      {
        label: 'Constantia',
        intent: 'primary',
        trailingIconName: 'map-marker-outline',
      },
    ],
  },
  {
    id: 'region-row-2',
    data: [
      {
        label: 'West Coast',
        intent: 'primary',
        trailingIconName: 'map-marker-outline',
      },
    ],
  },
] as const;

const PANELS: ReadonlyArray<FavouritePanel> = [
  {
    key: 'wines',
    title: STRINGS.favouriteWines,
    rows: WINE_CHIP_ROWS,
  },
  {
    key: 'regions',
    title: STRINGS.preferredRegions,
    rows: REGION_CHIP_ROWS,
  },
] as const;

export function FavouriteWinesAndRegionsScreen(_props: Props): React.JSX.Element {
  return (
    <AppScreen scroll>
      <View style={styles.container}>
        <AppText style={styles.heading} variant="h1Section">
          {STRINGS.heading}
        </AppText>

        <FlatList
          data={PANELS}
          keyExtractor={(item) => item.key}
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={styles.panelSeparator} />}
          renderItem={({ item }) => (
            <View style={styles.panel}>
              <View style={styles.panelHeader}>
                <AppText style={styles.panelTitle} variant="title">
                  {item.title}
                </AppText>
                <View style={styles.panelEditButton}>
                  <MaterialCommunityIcons color={colors.textInverse} name="pencil-outline" size={16} />
                </View>
              </View>
              <View style={styles.panelDivider} />
              <FlatList
                data={item.rows}
                keyExtractor={(row) => row.id}
                scrollEnabled={false}
                ItemSeparatorComponent={() => <View style={styles.rowSeparator} />}
                renderItem={({ item: row }) => (
                  <FlatList
                    contentContainerStyle={styles.rowContent}
                    data={row.data}
                    horizontal
                    keyExtractor={(chip) => chip.label}
                    renderItem={({ item: chip }) => <AppChip {...chip} />}
                    scrollEnabled={false}
                    showsHorizontalScrollIndicator={false}
                  />
                )}
              />
            </View>
          )}
        />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xl,
    paddingTop: spacing.md,
  },
  heading: {
    color: colors.accent,
    textAlign: 'center',
  },
  panelSeparator: {
    height: spacing.md,
  },
  panel: {
    backgroundColor: colors.bgSurface,
    borderColor: colors.border,
    borderRadius: spacing.sm,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  panelHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  panelTitle: {
    color: colors.textPrimary,
  },
  panelEditButton: {
    alignItems: 'center',
    backgroundColor: colors.primaryDark,
    borderRadius: 22,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  panelDivider: {
    backgroundColor: colors.border,
    height: 1,
    marginTop: spacing.sm,
  },
  rowSeparator: {
    height: spacing.xs,
  },
  rowContent: {
    columnGap: spacing.xs,
    paddingTop: spacing.sm,
  },
});
