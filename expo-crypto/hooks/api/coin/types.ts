export interface CoinModel {
    id: string;
    name: string;
    symbol: string;
    image: string;
    current_price: number;
    price_change_percentage_24h: number;
}

export interface SearchCoinMarketsModel {
    vs_currency?: 'usd' | 'eur';
    order?: 'market_cap_desc' | 'market_cap_asc';
    per_page?: number;
    page?: number;
    sparkline?: boolean;
}
