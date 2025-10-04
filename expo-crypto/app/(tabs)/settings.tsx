import { Appearance, StyleSheet, Switch, useColorScheme, View } from 'react-native';

import { ThemedText } from '@/components/atoms/themedText';
import { ThemedView } from '@/components/atoms/themedView';
import { localStorage } from '../_layout';

export default function SettingsScreen() {
  const colorScheme = useColorScheme();

  const toggleDarkMode = () => {
    const newTheme = colorScheme === 'dark' ? 'light' : 'dark';
    Appearance.setColorScheme(newTheme);
    localStorage.set('theme', newTheme);
  };

  return (
    <ThemedView style={styles.container}>
      <View>
        <ThemedText type="subtitle">View</ThemedText>
        <View style={styles.setting}>
          <ThemedText>Dark mode</ThemedText>
          <Switch value={colorScheme === 'dark'} onValueChange={toggleDarkMode} />
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  setting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12
  }
});
