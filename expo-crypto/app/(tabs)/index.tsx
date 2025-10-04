import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, View } from 'react-native';

import CoinMarketListItem from '@/components/atoms/coinMarketListItem';
import LoadErrorTryagain from '@/components/atoms/loadErrorTryAgain';
import useCoin from '@/hooks/api/coin';

export default function HomeScreen() {
  const { useSearchCoinMarkets } = useCoin();
  const { data: coins = [], isLoading: isLoadingCoinMarkets, isFetching: isFetchingCoinMarkets, isError: isErrorCoinMarkets, refetch: refetchCoinMarkets } = useSearchCoinMarkets(
    { vs_currency: 'usd', order: 'market_cap_desc', per_page: 10, page: 1, sparkline: false }
  );

  return (
    <View style={styles.container}>
      {
        isLoadingCoinMarkets &&
        <ActivityIndicator style={{ paddingTop: 20 }} size="large" />
      }
      {
        !isLoadingCoinMarkets && isErrorCoinMarkets &&
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <LoadErrorTryagain onPress={refetchCoinMarkets} />
        </View>
      }
      {
        !isLoadingCoinMarkets && !isErrorCoinMarkets &&
        <FlatList
          data={coins}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <CoinMarketListItem coin={item} />}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={isFetchingCoinMarkets} onRefresh={refetchCoinMarkets} />}
        />
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});
