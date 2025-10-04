import { Button } from "react-native";
import { ThemedText } from "../themedText";

interface LoadErrorTryagainProps {
    onPress: () => void;
}

const LoadErrorTryagain = ({ onPress }: LoadErrorTryagainProps) => {

    return (
        <>
            <ThemedText>Something went wrong, try loading again</ThemedText>
            <Button title="Try Again" onPress={onPress} />
        </>
    );
};

export default LoadErrorTryagain;