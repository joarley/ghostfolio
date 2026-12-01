/**
 * Fork-specific support for Bitcoin (BTC) as an account currency.
 *
 * All BTC special cases live here so that merges with upstream only touch
 * one-line call sites.
 */
import { DEFAULT_CURRENCY } from './config';

export const BITCOIN_CURRENCY = 'BTC';

export const BITCOIN_PRECISION = 8;

/**
 * Exchange rate pair generated for accounts in BTC (e.g. USDBTC). Yahoo
 * Finance has no such pair, so it is fetched as BTC-USD and inverted.
 */
export const BITCOIN_EXCHANGE_RATE_SYMBOL = `${DEFAULT_CURRENCY}${BITCOIN_CURRENCY}`;

export const BITCOIN_YAHOO_FINANCE_SYMBOL = `${BITCOIN_CURRENCY}-${DEFAULT_CURRENCY}`;

// Bitcoin symbols per data source: MANUAL, YAHOO and COINGECKO
const BITCOIN_SYMBOLS = [
  BITCOIN_CURRENCY,
  `${BITCOIN_CURRENCY}${DEFAULT_CURRENCY}`,
  'bitcoin'
];

export function isBitcoinCurrency(aCurrency?: string | null) {
  return aCurrency === BITCOIN_CURRENCY;
}

export function isBitcoinSymbol(aSymbol?: string | null) {
  return !!aSymbol && BITCOIN_SYMBOLS.includes(aSymbol);
}

export function getBitcoinCurrencyPrecision(
  aCurrency?: string | null,
  aDefaultPrecision?: number
) {
  return isBitcoinCurrency(aCurrency) ? BITCOIN_PRECISION : aDefaultPrecision;
}

export function getBitcoinSymbolPrecision(
  aSymbol?: string | null,
  aDefaultPrecision?: number
) {
  return isBitcoinSymbol(aSymbol) ? BITCOIN_PRECISION : aDefaultPrecision;
}
