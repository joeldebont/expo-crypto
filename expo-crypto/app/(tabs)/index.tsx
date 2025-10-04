import CoinMarketListItem from '@/components/atoms/coinMarketListItem';
import ContainerView from '@/components/atoms/containerView';
import EmptyListComponent from '@/components/atoms/emptyListComponent';
import LoadErrorTryagain from '@/components/atoms/loadErrorTryAgain';
import ThemedInput from '@/components/atoms/themedInput';
import useCoin from '@/hooks/api/coin';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
} from 'react-native';

export default function HomeScreen() {
    const { useSearchCoinMarkets } = useCoin();
    const {
        data: coins = [],
        isLoading: isLoadingCoinMarkets,
        isFetching: isFetchingCoinMarkets,
        isError: isErrorCoinMarkets,
        refetch: refetchCoinMarkets,
    } = useSearchCoinMarkets({
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: 10,
        page: 1,
        sparkline: false,
    });

    const [searchString, setSearchString] = useState('');

    const filteredCoins = useMemo(
        () =>
            coins.filter(
                (coin) =>
                    coin.name
                        .toLowerCase()
                        .includes(searchString.toLowerCase()) ||
                    coin.symbol
                        .toLowerCase()
                        .includes(searchString.toLowerCase())
            ),
        [coins, searchString]
    );

    return (
        <ContainerView>
            {isLoadingCoinMarkets && (
                <ActivityIndicator style={{ paddingTop: 20 }} size="large" />
            )}
            {!isLoadingCoinMarkets && isErrorCoinMarkets && (
                <View
                    style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <LoadErrorTryagain
                        onPress={refetchCoinMarkets}
                        isRefetching={isFetchingCoinMarkets}
                    />
                </View>
            )}
            {!isLoadingCoinMarkets && !isErrorCoinMarkets && (
                <View>
                    <ThemedInput
                        placeholder="Search"
                        value={searchString}
                        onChangeText={setSearchString}
                    />
                    <FlatList
                        data={filteredCoins}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <CoinMarketListItem coin={item} />
                        )}
                        showsVerticalScrollIndicator={false}
                        refreshControl={
                            <RefreshControl
                                refreshing={isFetchingCoinMarkets}
                                onRefresh={refetchCoinMarkets}
                            />
                        }
                        ListEmptyComponent={
                            <EmptyListComponent text="No coins found" />
                        }
                    />
                </View>
            )}
        </ContainerView>
    );
}
