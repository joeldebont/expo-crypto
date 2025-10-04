import { Colors } from '@/constants/theme';
import { CoinModel } from '@/hooks/api/coin/types';
import { useColorScheme } from '@/hooks/theme/use-color-scheme';
import { formatToCurrency, roundTo } from '@/utils/numberHelpers';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '../themedText';
import { ThemedView } from '../themedView';

interface CoinMarketListItemProps {
    coin: CoinModel;
}

const CoinMarketListItem = ({ coin }: CoinMarketListItemProps) => {
    const colorScheme = useColorScheme();

    const changePercentage24h = roundTo(coin.price_change_percentage_24h, 2);
    const changePercentage24hColor =
        changePercentage24h > 0
            ? Colors[colorScheme ?? 'light'].green
            : changePercentage24h < 0
            ? Colors[colorScheme ?? 'light'].red
            : Colors[colorScheme ?? 'light'].textSecondary;

    const priceText = formatToCurrency(coin.current_price);

    return (
        <ThemedView style={styles.container}>
            <Image source={{ uri: coin.image }} style={styles.image} />
            <View style={styles.textContainer}>
                <ThemedText>{coin.symbol.toUpperCase()}</ThemedText>
                <ThemedText>{coin.name}</ThemedText>
            </View>
            <View style={styles.priceContainer}>
                <ThemedText>{priceText}</ThemedText>
                <ThemedText style={{ color: changePercentage24hColor }}>
                    {changePercentage24h}%
                </ThemedText>
            </View>
        </ThemedView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        gap: 10,
    },
    image: {
        width: 44,
        height: 44,
    },
    textContainer: {
        flexDirection: 'column',
        justifyContent: 'space-between',
    },
    priceContainer: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        marginLeft: 'auto',
        alignItems: 'flex-end',
    },
});

export default CoinMarketListItem;
