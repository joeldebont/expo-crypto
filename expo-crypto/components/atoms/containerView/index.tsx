import { StyleSheet } from 'react-native';
import { ThemedView } from '../themedView';

interface ContainerViewProps {
    children: React.ReactNode;
}

const ContainerView = ({ children }: ContainerViewProps) => {
    return <ThemedView style={styles.container}>{children}</ThemedView>;
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
    },
});

export default ContainerView;
