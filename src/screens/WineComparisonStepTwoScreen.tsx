import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { WineComparisonFormCard, type WineComparisonFormValue } from '../components/composed/WineComparisonFormCard';
import { AppButton } from '../components/ui/AppButton';
import { AppScreen } from '../components/ui/AppScreen';
import { AppText } from '../components/ui/AppText';
import { colors, spacing } from '../theme';
import type { ProfileStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<ProfileStackParamList, 'WineComparisonStepTwo'>;

const STRINGS = {
  heading: 'WINE COMPARISON\nTOOL',
  title: 'Add Wine 2 Details',
  compare: 'Compare Wines',
} as const;

const INITIAL_VALUE: WineComparisonFormValue = {
  name: '',
  year: '',
  rating: 0,
  location: '',
  caption: '',
  visibility: 'Public',
};

export function WineComparisonStepTwoScreen({ navigation }: Props): React.JSX.Element {
  const [value, setValue] = useState<WineComparisonFormValue>(INITIAL_VALUE);

  const updateValue = <K extends keyof WineComparisonFormValue>(key: K, nextValue: WineComparisonFormValue[K]) => {
    setValue((currentValue) => ({
      ...currentValue,
      [key]: nextValue,
    }));
  };

  return (
    <AppScreen scroll>
      <StatusBar style="light" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.keyboardContainer}>
        <View style={styles.container}>
          <AppText color={colors.textInverse} style={styles.heading} variant="h1Section">
            {STRINGS.heading}
          </AppText>

          <WineComparisonFormCard
            locationIconName="chevron-down"
            onChangeCaption={(nextValue) => updateValue('caption', nextValue)}
            onChangeLocation={(nextValue) => updateValue('location', nextValue)}
            onChangeName={(nextValue) => updateValue('name', nextValue)}
            onChangeRating={(nextValue) => updateValue('rating', nextValue)}
            onChangeVisibility={(nextValue) => updateValue('visibility', nextValue)}
            onChangeYear={(nextValue) => updateValue('year', nextValue)}
            onResetPress={() => setValue(INITIAL_VALUE)}
            title={STRINGS.title}
            value={value}
          />

          <View style={styles.footerButton}>
            <AppButton
              label={STRINGS.compare}
              onPress={() => navigation.navigate('WineComparisonResults')}
              size="regular"
              variant="primary"
            />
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
  footerButton: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
});
