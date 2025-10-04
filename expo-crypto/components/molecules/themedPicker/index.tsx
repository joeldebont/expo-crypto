import { IconSymbol } from '@/components/atoms/icons/icon-symbol';
import { ThemedText } from '@/components/atoms/themedText';
import { useThemeColor } from '@/hooks/theme/use-theme-color';
import { BottomSheetModal as BottomSheetModalGorham } from '@gorhom/bottom-sheet';
import { useRef, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import BottomSheetModal from '../bottomSheetModal';

export interface PickerItemProps {
    label: string;
    value: string;
}

interface PickerProps {
    lightColor?: string;
    darkColor?: string;
    items: PickerItemProps[];
    value?: string;
}

const ThemedPicker = ({ items, lightColor, darkColor, value }: PickerProps) => {
    const backgroundColor = useThemeColor(
        { light: lightColor, dark: darkColor },
        'input'
    );
    const borderColor = useThemeColor(
        { light: lightColor, dark: darkColor },
        'border'
    );
    const textColor = useThemeColor(
        { light: lightColor, dark: darkColor },
        'text'
    );

    const bottomSheetRef = useRef<BottomSheetModalGorham>(null);

    const [selectedValue, setSelectedValue] = useState(
        value ?? items[0]?.value ?? ''
    );

    const openSheet = () => {
        bottomSheetRef.current?.present();
    };

    const closeSheet = (value: string) => {
        setSelectedValue(value);
        bottomSheetRef.current?.dismiss();
    };

    const selectedValueLabel = items.find(
        (item) => item.value === selectedValue
    )?.label;

    return (
        <>
            <TouchableOpacity
                style={[styles.input, { backgroundColor, borderColor }]}
                onPress={openSheet}
            >
                <ThemedText>{selectedValueLabel}</ThemedText>
                <IconSymbol name="chevron.down" color={textColor} size={16} />
            </TouchableOpacity>

            <BottomSheetModal
                ref={bottomSheetRef}
                lightColor={lightColor}
                darkColor={darkColor}
                title="Select your language"
            >
                {items.map((item) => (
                    <TouchableOpacity
                        key={item.value}
                        style={styles.item}
                        onPress={() => closeSheet(item.value)}
                    >
                        <View
                            style={[
                                styles.itemIndicator,
                                selectedValue === item.value && {
                                    backgroundColor: textColor,
                                },
                                { borderColor: textColor },
                            ]}
                        />
                        <ThemedText>{item.label}</ThemedText>
                    </TouchableOpacity>
                ))}
            </BottomSheetModal>
        </>
    );
};

const styles = StyleSheet.create({
    input: {
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    sheetContainer: {
        flex: 1,
        alignItems: 'center',
    },
    sheetTitle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    item: {
        width: '100%',
        paddingHorizontal: 20,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 20,
    },
    itemIndicator: {
        borderRadius: 20,
        borderWidth: 1,
        height: 18,
        width: 18,
    },
});

export default ThemedPicker;
