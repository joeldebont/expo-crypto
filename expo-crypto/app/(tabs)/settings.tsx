import {
  Appearance,
  StyleSheet,
  Switch,
  useColorScheme,
  View,
} from 'react-native';

import ContainerView from '@/components/atoms/containerView';
import { ThemedText } from '@/components/atoms/themedText';
import ThemedPicker, {
  PickerItemProps,
} from '@/components/molecules/themedPicker';
import { localStorage } from '../_layout';

export default function SettingsScreen() {
    const colorScheme = useColorScheme();

    const toggleDarkMode = () => {
        const newTheme = colorScheme === 'dark' ? 'light' : 'dark';
        Appearance.setColorScheme(newTheme);
        localStorage.set('theme', newTheme);
    };

    const languageOptions: PickerItemProps[] = [
        { label: 'English', value: 'en' },
        { label: 'Nederlands', value: 'nl' },
        { label: 'Deutsch', value: 'de' },
    ];

    return (
        <ContainerView>
            <View style={styles.section}>
                <ThemedText type="subtitle">Change language</ThemedText>
                <ThemedPicker items={languageOptions} />
            </View>
            <View style={styles.section}>
                <ThemedText type="subtitle">View</ThemedText>
                <View style={styles.setting}>
                    <ThemedText>Dark mode</ThemedText>
                    <Switch
                        value={colorScheme === 'dark'}
                        onValueChange={toggleDarkMode}
                    />
                </View>
            </View>
        </ContainerView>
    );
}

const styles = StyleSheet.create({
    section: {
        paddingVertical: 20,
        gap: 10,
    },
    setting: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
});
