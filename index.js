import { Spot, SPOT_REST_API_PROD_URL } from '@binance/spot';
import dotenv from 'dotenv';

dotenv.config();

const configurationRestAPI = {
  apiKey: process.env.BINANCE_API_KEY,
  apiSecret: process.env.BINANCE_SECRET_KEY,
  basePath: SPOT_REST_API_PROD_URL,
};

const client = new Spot({ configurationRestAPI });

async function executeTrade() {
  try {
    const response = await client.restAPI.orderTest({
      symbol: 'BTCUSDT',
      side: 'BUY',
      type: 'MARKET',
      quoteOrderQty: 5
    });
    const data = await response.data();
    console.log(data);
  } catch (e) {
    console.error(e);
  }
}

executeTrade();