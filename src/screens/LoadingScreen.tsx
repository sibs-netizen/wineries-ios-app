import { StyleSheet, View } from 'react-native';
import { AppText } from '../components/ui/AppText';
import { colors } from '../theme';
import { APP_STRINGS } from '../utils/constants';

export function LoadingScreen(): React.JSX.Element {
  return (
    <View style={styles.container}>
      <AppText variant="title">{APP_STRINGS.loading}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bgCanvas,
  },
});
