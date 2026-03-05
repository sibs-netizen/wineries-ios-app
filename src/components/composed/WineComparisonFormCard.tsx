import { StyleSheet, View } from 'react-native';
import { AppButton } from '../ui/AppButton';
import { AppChip } from '../ui/AppChip';
import { AppInput } from '../ui/AppInput';
import { AppText } from '../ui/AppText';
import { RatingDisplay } from '../ui/RatingDisplay';
import { colors, spacing, typography } from '../../theme';

export interface WineComparisonFormValue {
  name: string;
  year: string;
  rating: number;
  location: string;
  caption: string;
  visibility: string;
}

export interface WineComparisonFormCardProps {
  title: string;
  value: WineComparisonFormValue;
  locationIconName: 'magnify' | 'chevron-down';
  onChangeName: (nextValue: string) => void;
  onChangeYear: (nextValue: string) => void;
  onChangeRating: (nextValue: number) => void;
  onChangeLocation: (nextValue: string) => void;
  onChangeCaption: (nextValue: string) => void;
  onChangeVisibility: (nextValue: string) => void;
  onResetPress: () => void;
}

const STRINGS = {
  manualEntry: 'Manual Entry',
  scanLabel: 'Scan label',
  myCellar: 'My Cellar',
  name: 'Name',
  year: 'Year',
  rating: 'Rating',
  location: 'Add location',
  caption: 'Caption',
  captionPlaceholder: 'Describe your wine experience...',
  visibility: 'Who can view this post?',
} as const;

export function WineComparisonFormCard({
  title,
  value,
  locationIconName,
  onChangeName,
  onChangeYear,
  onChangeRating,
  onChangeLocation,
  onChangeCaption,
  onChangeVisibility,
  onResetPress,
}: WineComparisonFormCardProps): React.JSX.Element {
  return (
    <View style={styles.card}>
      <AppText color={colors.textInverse} style={styles.title} variant="h2Card">
        {title}
      </AppText>

      <View style={styles.entryModeRow}>
        <AppChip
          intent="primary"
          label={STRINGS.manualEntry}
          selected
          tone="dark"
          variant="filled"
        />
        <AppChip intent="primary" label={STRINGS.scanLabel} tone="dark" variant="outlined" />
        <AppChip intent="primary" label={STRINGS.myCellar} tone="dark" variant="outlined" />
      </View>

      <View style={styles.twoColumnRow}>
        <AppInput
          containerStyle={styles.columnField}
          label={STRINGS.name}
          placeholder="Enter name of wine"
          tone="dark"
          value={value.name}
          onChangeText={onChangeName}
        />
        <AppInput
          containerStyle={styles.columnField}
          keyboardType="number-pad"
          label={STRINGS.year}
          placeholder="Enter year of wine"
          tone="dark"
          value={value.year}
          onChangeText={onChangeYear}
        />
      </View>

      <View style={styles.twoColumnRow}>
        <View style={styles.columnField}>
          <AppText color={colors.textInverse} style={styles.inlineLabel} variant="bodyStrong">
            {STRINGS.rating}
          </AppText>
          <View style={styles.ratingField}>
            <RatingDisplay
              editable
              onChange={onChangeRating}
              tone="dark"
              value={value.rating}
              variant="stars"
            />
          </View>
        </View>
        <AppInput
          containerStyle={styles.columnField}
          label={STRINGS.location}
          placeholder="Search location..."
          rightIconName={locationIconName}
          tone="dark"
          value={value.location}
          onChangeText={onChangeLocation}
        />
      </View>

      <AppInput
        label={STRINGS.caption}
        multiline
        numberOfLines={4}
        placeholder={STRINGS.captionPlaceholder}
        tone="dark"
        value={value.caption}
        onChangeText={onChangeCaption}
      />

      <AppInput
        label={STRINGS.visibility}
        placeholder="Public"
        rightIconName="eye-outline"
        tone="dark"
        value={value.visibility}
        onChangeText={onChangeVisibility}
      />

      <View style={styles.resetAction}>
        <AppButton label="Reset" onPress={onResetPress} size="regular" variant="outline" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primaryDark,
    borderRadius: spacing.sm,
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  title: {
    color: colors.textInverse,
    fontSize: 44,
    lineHeight: 50,
  },
  entryModeRow: {
    columnGap: spacing.xs,
    flexDirection: 'row',
  },
  twoColumnRow: {
    columnGap: spacing.xs,
    flexDirection: 'row',
  },
  columnField: {
    flex: 1,
  },
  inlineLabel: {
    marginBottom: spacing.xs,
  },
  ratingField: {
    alignItems: 'flex-start',
    backgroundColor: 'transparent',
    borderColor: colors.borderDark,
    borderRadius: spacing.xs,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: spacing.xs,
  },
  resetAction: {
    alignItems: 'center',
    paddingTop: spacing.sm,
  },
});
