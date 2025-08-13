const { task } = require("hardhat/config")
task("token0_interact","----*******interact*******----")
.addParam("addr0","contract address")
.addParam("addr1","another contract address")
.setAction(async (taskArgs, hre) => {
    const token0Factory = await ethers.getContractFactory("MyToken00")
    const token0 = token0Factory.attach(taskArgs.addr0)
    const token1Factory = await ethers.getContractFactory("MyToken01")
    const token1 = token1Factory.attach(taskArgs.addr1)

    const [Account0,Account1] = await ethers.getSigners()
    console.log(`2 accounts are ${Account0.address} and ${Account1.address}`)
    const Amount0 = await token0.balanceOf(Account0.address)
    const Amount2 = await token1.balanceOf(Account0.address)
    
    const Amount1 = await token0.balanceOf(Account1.address)
    const Amount3 = await token1.balanceOf(Account1.address)

    const Amount4 = await token0.balanceOf("0xb1A3DC8a30799DD0B33D704dF1C046C25164F31C")
    const Amount5 = await token1.balanceOf("0xb1A3DC8a30799DD0B33D704dF1C046C25164F31C")

    const name0 = await token0.symbol()
    const name1 = await token1.symbol()

    console.log("\n===== token balance =====");
    console.log(`---------------------------`);
    console.log(`token:(${name0}) and (${name1})`);
    console.log(`account0:Amount0:${Amount0} and Amount1:${Amount2}`)
    console.log(`account1:Amount0:${Amount1} and Amount1:${Amount3}`)
    console.log(`uniswapV2 pool:Amount0:${Amount4} and Amount1:${Amount5}`)
     
    
    // const fundTx = await token0.fund({value:ethers.parseEther("0.00000000000003")})
    // await fundTx.wait()

    // const balance0 = await ethers.provider.getBalance(fundMe.target)
    // console.log(`now contract balance is ${balance0}`)

    // const fundTx1 = await fundMe.connect(Account1).fund({value:ethers.parseEther("0.00000000000002")})
    // await fundTx1.wait()

    // const balance1 = await ethers.provider.getBalance(fundMe.target)
    // console.log(`now contract balance is ${balance1}`)



    // console.log(`Amount0:${Amount0}`)
    // console.log(`Amount0:${Amount1}`)   


})

module.exports = {}