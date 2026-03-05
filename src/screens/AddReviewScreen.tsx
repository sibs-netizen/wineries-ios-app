import { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton } from '../components/ui/AppButton';
import { AppInput } from '../components/ui/AppInput';
import { AppScreen } from '../components/ui/AppScreen';
import { AppText } from '../components/ui/AppText';
import { RatingDisplay } from '../components/ui/RatingDisplay';
import { colors, spacing } from '../theme';
import type { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'AddReviewModal'>;

const STRINGS = {
  heading: 'ADD A NEW REVIEW',
  uploadLabel: 'Image Upload',
  uploadPrompt: 'Upload Image and Videos',
  nameLabel: 'Name',
  yearLabel: 'Year',
  locationLabel: 'Add location',
  ratingLabel: 'Rating',
  captionLabel: 'Caption',
  captionPlaceholder: 'Describe your wine experience...',
  visibilityLabel: 'Who can view this post?',
  visibilityPlaceholder: 'Public',
  postReview: 'Post Review',
} as const;

export function AddReviewScreen({ navigation }: Props): React.JSX.Element {
  const [name, setName] = useState('');
  const [year, setYear] = useState('');
  const [rating, setRating] = useState(0);
  const [location, setLocation] = useState('');
  const [caption, setCaption] = useState('');
  const [visibility, setVisibility] = useState<string>(STRINGS.visibilityPlaceholder);

  const hasRequiredFields = useMemo(() => {
    return Boolean(name.trim()) && Boolean(year.trim()) && rating > 0;
  }, [name, rating, year]);

  const handlePost = () => {
    if (!hasRequiredFields) {
      return;
    }

    navigation.goBack();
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

          <View style={styles.formCard}>
            <AppInput
              label={STRINGS.uploadLabel}
              onUploadPress={() => undefined}
              uploadPrompt={STRINGS.uploadPrompt}
              variant="upload"
            />

            <View style={styles.twoColumnRow}>
              <AppInput
                containerStyle={styles.columnField}
                label={STRINGS.nameLabel}
                placeholder="Enter name of wine"
                value={name}
                onChangeText={setName}
              />
              <AppInput
                containerStyle={styles.columnField}
                keyboardType="number-pad"
                label={STRINGS.yearLabel}
                placeholder="Enter year of wine"
                value={year}
                onChangeText={setYear}
              />
            </View>

            <View style={styles.twoColumnRow}>
              <View style={styles.columnField}>
                <AppText style={styles.inlineLabel} variant="bodyStrong">
                  {STRINGS.ratingLabel}
                </AppText>
                <View style={styles.ratingField}>
                  <RatingDisplay editable onChange={setRating} showValue value={rating} variant="stars" />
                </View>
              </View>
              <AppInput
                containerStyle={styles.columnField}
                label={STRINGS.locationLabel}
                placeholder="Search location..."
                rightIconAccessibilityLabel="Search location"
                rightIconName="magnify"
                value={location}
                onChangeText={setLocation}
              />
            </View>

            <AppInput
              label={STRINGS.captionLabel}
              multiline
              numberOfLines={4}
              placeholder={STRINGS.captionPlaceholder}
              value={caption}
              onChangeText={setCaption}
            />

            <AppInput
              label={STRINGS.visibilityLabel}
              placeholder={STRINGS.visibilityPlaceholder}
              rightIconName="eye-outline"
              value={visibility}
              onChangeText={setVisibility}
            />

            <View style={styles.buttonWrap}>
              <AppButton
                disabled={!hasRequiredFields}
                label={STRINGS.postReview}
                onPress={handlePost}
                size="regular"
                variant="primary"
              />
            </View>
          </View>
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
    textAlign: 'center',
  },
  formCard: {
    backgroundColor: colors.bgSurface,
    borderColor: colors.border,
    borderRadius: spacing.sm,
    borderWidth: 1,
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  twoColumnRow: {
    columnGap: spacing.xs,
    flexDirection: 'row',
  },
  columnField: {
    flex: 1,
  },
  inlineLabel: {
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  ratingField: {
    alignItems: 'flex-start',
    backgroundColor: colors.surfaceWhite,
    borderColor: colors.border,
    borderRadius: spacing.xs,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: spacing.xs,
  },
  buttonWrap: {
    alignItems: 'center',
    marginTop: spacing.sm,
  },
});
