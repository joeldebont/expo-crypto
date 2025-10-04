import { StyleSheet } from 'react-native';
import { ThemedText } from '../themedText';
import { ThemedView } from '../themedView';

interface EmptyListComponentProps {
    text: string;
}

const EmptyListComponent = ({ text }: EmptyListComponentProps) => {
    return (
        <ThemedView style={styles.container}>
            <ThemedText>{text}</ThemedText>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 20,
    },
});

export default EmptyListComponent;
