import { ActivityIndicator, Button } from 'react-native';
import { ThemedText } from '../themedText';
import { ThemedView } from '../themedView';

interface LoadErrorTryagainProps {
    onPress: () => void;
    isRefetching?: boolean;
}

const LoadErrorTryagain = ({
    onPress,
    isRefetching,
}: LoadErrorTryagainProps) => {
    return (
        <ThemedView>
            <ThemedText>Something went wrong, try loading again</ThemedText>
            {!isRefetching && <Button title="Try Again" onPress={onPress} />}
            {isRefetching && <ActivityIndicator size="large" />}
        </ThemedView>
    );
};

export default LoadErrorTryagain;
