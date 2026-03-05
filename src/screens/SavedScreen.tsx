import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { PlaceholderScreen } from '../components/composed/PlaceholderScreen';
import type { AppTabsParamList } from '../types/navigation';

type Props = BottomTabScreenProps<AppTabsParamList, 'SavedTab'>;

const STRINGS = {
  heading: 'SAVED',
  subheading: 'Saved Screen Placeholder',
  description: 'Saved posts/wines screen structure is reserved for Phase 3 implementation.',
} as const;

export function SavedScreen(_props: Props): React.JSX.Element {
  return (
    <PlaceholderScreen
      heading={STRINGS.heading}
      subheading={STRINGS.subheading}
      description={STRINGS.description}
    />
  );
}
