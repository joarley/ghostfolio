import {
  BITCOIN_EXCHANGE_RATE_SYMBOL,
  BITCOIN_PRECISION,
  BITCOIN_YAHOO_FINANCE_SYMBOL,
  getBitcoinCurrencyPrecision,
  getBitcoinSymbolPrecision,
  isBitcoinCurrency,
  isBitcoinSymbol
} from './bitcoin-helper';
import { isValidCurrencyCode } from './helper';

describe('Bitcoin helper', () => {
  it('builds the exchange rate symbols', () => {
    expect(BITCOIN_EXCHANGE_RATE_SYMBOL).toEqual('USDBTC');
    expect(BITCOIN_YAHOO_FINANCE_SYMBOL).toEqual('BTC-USD');
  });

  it('detects BTC as currency', () => {
    expect(isBitcoinCurrency('BTC')).toEqual(true);
    expect(isBitcoinCurrency('btc')).toEqual(false);
    expect(isBitcoinCurrency('bitcoin')).toEqual(false);
    expect(isBitcoinCurrency('USD')).toEqual(false);
    expect(isBitcoinCurrency(null)).toEqual(false);
    expect(isBitcoinCurrency(undefined)).toEqual(false);
  });

  it('detects Bitcoin symbols of all data sources', () => {
    expect(isBitcoinSymbol('BTC')).toEqual(true);
    expect(isBitcoinSymbol('BTCUSD')).toEqual(true);
    expect(isBitcoinSymbol('bitcoin')).toEqual(true);
    expect(isBitcoinSymbol('ETHUSD')).toEqual(false);
    expect(isBitcoinSymbol(null)).toEqual(false);
  });

  it('returns the precision', () => {
    expect(getBitcoinCurrencyPrecision('BTC', 2)).toEqual(BITCOIN_PRECISION);
    expect(getBitcoinCurrencyPrecision('USD', 2)).toEqual(2);
    expect(getBitcoinCurrencyPrecision('USD')).toBeUndefined();
    expect(getBitcoinSymbolPrecision('bitcoin')).toEqual(BITCOIN_PRECISION);
    expect(getBitcoinSymbolPrecision('AAPL')).toBeUndefined();
  });

  it('accepts BTC as valid currency code', () => {
    expect(isValidCurrencyCode('BTC')).toEqual(true);
    expect(isValidCurrencyCode('btc')).toEqual(false);
    expect(isValidCurrencyCode('USD')).toEqual(true);
    expect(isValidCurrencyCode('GBp')).toEqual(true);
  });
});
