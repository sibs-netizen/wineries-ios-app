import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { PlaceholderScreen } from '../components/composed/PlaceholderScreen';
import type { AppTabsParamList } from '../types/navigation';

type Props = BottomTabScreenProps<AppTabsParamList, 'AddTab'>;

const STRINGS = {
  heading: 'ADD',
  subheading: 'Add Modal Trigger',
  description: 'This route is intercepted by the tab listener to open the Add Review modal.',
} as const;

export function AddTabPlaceholderScreen(_props: Props): React.JSX.Element {
  return (
    <PlaceholderScreen
      heading={STRINGS.heading}
      subheading={STRINGS.subheading}
      description={STRINGS.description}
    />
  );
}
