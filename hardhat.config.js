require("@nomicfoundation/hardhat-toolbox");
require("@chainlink/env-enc").config()
require("./tasks")
const SEPOLIA_URL = process.env.SEPOLIA_URL
const PRIVATE = process.env.PRIVATE
const PRIVATE1 = process.env.PRIVATE1
const { ProxyAgent, setGlobalDispatcher } = require("undici");
const proxyAgent = new ProxyAgent("http://127.0.0.1:7890");
setGlobalDispatcher(proxyAgent);

const MY_TOKEN = process.env.MY_TOKEN

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.28",
  networks:{
    sepolia:{
      url:SEPOLIA_URL,
      accounts: [PRIVATE,PRIVATE1],
      chainId:11155111
    }
  },
    etherscan:{
      apiKey :{
        sepolia :MY_TOKEN
  }
}
};
