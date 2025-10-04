import { useThemeColor } from '@/hooks/theme/use-theme-color';
import { StyleSheet, TextInput, TextInputProps } from 'react-native';

export type ThemedInputProps = TextInputProps & {
    lightColor?: string;
    darkColor?: string;
};

const ThemedInput = ({
    style,
    lightColor,
    darkColor,
    ...otherProps
}: ThemedInputProps) => {
    const backgroundColor = useThemeColor(
        { light: lightColor, dark: darkColor },
        'input'
    );
    const textColor = useThemeColor(
        { light: lightColor, dark: darkColor },
        'text'
    );
    const borderColor = useThemeColor(
        { light: lightColor, dark: darkColor },
        'border'
    );

    return (
        <TextInput
            style={[
                styles.input,
                style,
                { backgroundColor, color: textColor, borderColor },
            ]}
            {...otherProps}
        />
    );
};

const styles = StyleSheet.create({
    input: {
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
    },
});

export default ThemedInput;
