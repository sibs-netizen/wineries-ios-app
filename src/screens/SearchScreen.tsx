import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { PlaceholderScreen } from '../components/composed/PlaceholderScreen';
import type { AppTabsParamList } from '../types/navigation';

type Props = BottomTabScreenProps<AppTabsParamList, 'SearchTab'>;

const STRINGS = {
  heading: 'SEARCH',
  subheading: 'Search Screen Placeholder',
  description: 'Search UI design is not in the current PNG boards and will be expanded later.',
} as const;

export function SearchScreen(_props: Props): React.JSX.Element {
  return (
    <PlaceholderScreen
      heading={STRINGS.heading}
      subheading={STRINGS.subheading}
      description={STRINGS.description}
    />
  );
}
