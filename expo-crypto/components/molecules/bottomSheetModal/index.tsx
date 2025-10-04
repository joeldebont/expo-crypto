import { IconSymbol } from '@/components/atoms/icons/icon-symbol';
import { ThemedText } from '@/components/atoms/themedText';
import { useThemeColor } from '@/hooks/theme/use-theme-color';
import {
    BottomSheetBackdrop,
    BottomSheetProps as BottomSheetGorhomProps,
    BottomSheetModal as BottomSheetModalGorhom,
    BottomSheetView,
} from '@gorhom/bottom-sheet';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface BottomSheetModalProps extends BottomSheetGorhomProps {
    ref: React.RefObject<BottomSheetModalGorhom | null>;
    children: React.ReactNode;
    title: string;
    lightColor?: string;
    darkColor?: string;
}

const BottomSheetModal = ({
    lightColor,
    darkColor,
    ref,
    children,
    title,
    ...props
}: BottomSheetModalProps) => {
    const backgroundColor = useThemeColor(
        { light: lightColor, dark: darkColor },
        'input'
    );
    const textColor = useThemeColor(
        { light: lightColor, dark: darkColor },
        'text'
    );

    const insets = useSafeAreaInsets();

    const closeSheet = () => {
        ref.current?.dismiss();
    };

    return (
        <BottomSheetModalGorhom
            {...props}
            ref={ref}
            handleStyle={[styles.sheetHandle, { backgroundColor }]}
            handleIndicatorStyle={{ backgroundColor: textColor }}
            backdropComponent={(props) => (
                <BottomSheetBackdrop
                    {...props}
                    pressBehavior="close"
                    appearsOnIndex={0}
                    disappearsOnIndex={-1}
                />
            )}
        >
            <BottomSheetView
                style={[
                    styles.sheetContainer,
                    { backgroundColor, paddingBottom: insets.bottom },
                ]}
            >
                <View style={styles.sheetTitle}>
                    <ThemedText type="subtitle">{title}</ThemedText>
                    <TouchableOpacity onPress={closeSheet}>
                        <IconSymbol name="xmark" size={18} color={textColor} />
                    </TouchableOpacity>
                </View>
                {children}
            </BottomSheetView>
        </BottomSheetModalGorhom>
    );
};

const styles = StyleSheet.create({
    sheetHandle: {
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    sheetContainer: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
    },
    sheetTitle: {
        flex: 1,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
});

export default BottomSheetModal;
