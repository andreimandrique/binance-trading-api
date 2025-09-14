import { Spot, SPOT_REST_API_PROD_URL } from '@binance/spot';
import dotenv from 'dotenv';

dotenv.config();

const configurationRestAPI = {
  apiKey: process.env.BINANCE_API_KEY,
  apiSecret: process.env.BINANCE_SECRET_KEY,
  basePath: SPOT_REST_API_PROD_URL,
};

const client = new Spot({ configurationRestAPI });

async function accountBalance() {
  try{
    const response = await client.restAPI.getAccount();
    const data = await response.data();
    console.log(data);
  }catch (e) {
    console.error(e);
  }
}

export default accountBalance;