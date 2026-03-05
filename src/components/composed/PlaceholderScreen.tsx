import { FlatList, StyleSheet, View } from 'react-native';
import { SectionCard } from './SectionCard';
import { AppButton, type ButtonVariant } from '../ui/AppButton';
import { AppScreen } from '../ui/AppScreen';
import { SectionHeader } from './SectionHeader';
import { spacing } from '../../theme';

export interface PlaceholderAction {
  key: string;
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
}

interface PlaceholderScreenProps {
  heading: string;
  subheading: string;
  description: string;
  actions?: PlaceholderAction[];
}

export function PlaceholderScreen({
  heading,
  subheading,
  description,
  actions = [],
}: PlaceholderScreenProps): React.JSX.Element {
  return (
    <AppScreen scroll>
      <View style={styles.container}>
        <SectionHeader title={heading} />
        <SectionCard title={subheading} description={description}>
          {actions.length > 0 ? (
            <FlatList
              data={actions}
              keyExtractor={(item) => item.key}
              scrollEnabled={false}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
              renderItem={({ item }) => (
                <AppButton
                  label={item.label}
                  onPress={item.onPress}
                  variant={item.variant ?? 'secondary'}
                />
              )}
            />
          ) : null}
        </SectionCard>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: spacing.lg,
  },
  separator: {
    height: spacing.sm,
  },
});
