const { task } = require("hardhat/config")
task("allowance","----*******interact*******----")
.addParam("addr","contract address")
.setAction(async (taskArgs, hre) => {
    const token0Factory = await ethers.getContractFactory("MyToken00")
    const token0 = token0Factory.attach("0xee2D67B86eA695404D1C1ebd2960d149D8CFd9f0")
    const token1Factory = await ethers.getContractFactory("MyToken01")
    const token1 = token1Factory.attach("0x25aD87824f0222a9C178C5BB3d53fc945ef8c51f")

    const [Account0,Account1] = await ethers.getSigners()
    console.log(`2 accounts are ${Account0.address} and ${Account1.address}`)
    // const approvalValue = ethers.utils.parseUnits("1000", 18)
    const Tx_0 = await token0.connect(Account0).approve(taskArgs.addr,"1000000000000000000000")
    await Tx_0.wait()
    const Tx_1 = await token1.connect(Account0).approve(taskArgs.addr,"1000000000000000000000")
    await Tx_1.wait()
    const Tx_3 = await token0.connect(Account1).approve(taskArgs.addr,"1000000000000000000000")
    await Tx_3.wait()
    const Tx_4 = await token1.connect(Account1).approve(taskArgs.addr,"1000000000000000000000")
    await Tx_4.wait()
    const Amount0 = await token0.allowance(Account0.address,taskArgs.addr)
    const Amount1 = await token1.allowance(Account0.address,taskArgs.addr)
    const Amount2 = await token0.allowance(Account1.address,taskArgs.addr)
    const Amount3 = await token1.allowance(Account1.address,taskArgs.addr)
    const name0 = await token0.symbol()
    const name1 = await token1.symbol()

    console.log("\n===== token contract allowance =====");
    console.log(`---------------------------`);
    console.log(`token:(${name0}) and (${name1})`);
    console.log(`allowance_0:Amount0:${Amount0} and Amount1:${Amount1}`)
    console.log(`allowance_1:Amount0:${Amount2} and Amount1:${Amount3}`)
    console.log("\n===== ************************ =====");

    // const Amount4 = await token0.balanceOf("0xb1A3DC8a30799DD0B33D704dF1C046C25164F31C")
    // const Amount5 = await token1.balanceOf("0xb1A3DC8a30799DD0B33D704dF1C046C25164F31C")



     
    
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