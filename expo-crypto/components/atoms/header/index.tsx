import { Colors } from '@/constants/theme';
import { useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '../themedText';
import { ThemedView } from '../themedView';

interface HeaderProps {
    title: string;
}

const Header = ({ title }: HeaderProps) => {
    const { top } = useSafeAreaInsets();
    const colorScheme = useColorScheme();

    return (
        <ThemedView
            style={{
                height: 150,
                justifyContent: 'center',
                alignItems: 'center',
                paddingTop: top,
                backgroundColor: Colors[colorScheme ?? 'light'].card,
            }}
        >
            <ThemedText type="title">{title}</ThemedText>
        </ThemedView>
    );
};

export default Header;
