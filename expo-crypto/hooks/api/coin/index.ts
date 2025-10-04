import { localStorage } from '@/app/_layout';
import { buildUriWithParams } from '@/utils/uriHelper';
import { UndefinedInitialDataOptions, useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { CoinModel, SearchCoinMarketsModel } from './types';

const coinQueryKeyBase = 'coin';
export const coinMarketsSearchQueryKeyExtension = '.searchMarkets';

export const buildCoinQueryKey = (
    queryKeyExtension: string,
    queryParams?: any
) => {
    return [coinQueryKeyBase, queryKeyExtension, queryParams];
};

const useCoin = () => {
    const baseUrl = 'https://api.coingecko.com/api/v3/coins';

    const searchCoinMarkets = async (params?: SearchCoinMarketsModel) => {
        const url = buildUriWithParams(`${baseUrl}/markets`, params);
        const response = await axios.get<CoinModel[]>(url);
        return response;
    };

    const useSearchCoinMarkets = (
        params?: SearchCoinMarketsModel,
        options?: Omit<
            UndefinedInitialDataOptions<
                CoinModel[],
                Error,
                CoinModel[],
                readonly unknown[]
            >,
            'queryKey' | 'queryFn'
        >
    ) => {
        const queryKey = buildCoinQueryKey(
            coinMarketsSearchQueryKeyExtension,
            params
        );

        return useQuery<CoinModel[]>({
            ...options,
            queryKey,
            queryFn: async () => {
                try {
                    const response = await searchCoinMarkets(params);

                    localStorage.set(
                        queryKey.toString(),
                        JSON.stringify(response.data)
                    );

                    return response.data;
                } catch (error) {
                    throw error;
                }
            },
            initialData: () => {
                const cachedData = localStorage.getString(queryKey.toString());
                if (cachedData) {
                    return JSON.parse(cachedData) as CoinModel[];
                }
                return undefined;
            },
        });
    };

    return {
        useSearchCoinMarkets,
    };
};

export default useCoin;
