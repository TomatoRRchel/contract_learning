
const { task } = require("hardhat/config")
task("interact-contract","----*******interact*******----")
.addParam("addr","contract address")
.setAction(async (taskArgs, hre) => {
    const fundMeFactory = await ethers.getContractFactory("FundMe")
    const fundMe = fundMeFactory.attach(taskArgs.addr)
    const [Account0,Account1] = await ethers.getSigners()
    const fundTx = await fundMe.fund({value:ethers.parseEther("0.00000000000003")})
    await fundTx.wait()
        console.log(`2 accounts are ${Account0.address} and ${Account1.address}`)
    const balance0 = await ethers.provider.getBalance(fundMe.target)
    console.log(`now contract balance is ${balance0}`)

    const fundTx1 = await fundMe.connect(Account1).fund({value:ethers.parseEther("0.00000000000002")})
    await fundTx1.wait()

    const balance1 = await ethers.provider.getBalance(fundMe.target)
    console.log(`now contract balance is ${balance1}`)

    const Amount0 = await fundMe.fundersToAmount(Account0.address)
    const Amount1 = await fundMe.fundersToAmount(Account1.address)

    console.log(`Amount0:${Amount0}`)
    console.log(`Amount0:${Amount1}`)   


})

module.exports = {}