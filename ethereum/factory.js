import web3 from "./web3";
import CampaignFactory from "./build/CampaignFactory.json";
require('dotenv').config();

const instance = new web3.eth.Contract(
  CampaignFactory.abi,
  '0xeD4D29b8716D4f5c200062d8F21739fABAe0eBc0'
);

export default instance;
