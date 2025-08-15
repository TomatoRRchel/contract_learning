const { task } = require("hardhat/config")
task("operation","----*******Interact  Uniswap *******----")
.addParam("addr","contract address")
.setAction(async (taskArgs, hre) => {
    const token0_addr = "0xee2D67B86eA695404D1C1ebd2960d149D8CFd9f0"
    const token1_addr ="0x25aD87824f0222a9C178C5BB3d53fc945ef8c51f"

    // const token0Factory = await ethers.getContractFactory("MyToken00")
    // const token0 = token0Factory.attach(token0_addr)
    // const token1Factory = await ethers.getContractFactory("MyToken01")
    // const token1 = token1Factory.attach(token1_addr)
    const uniFactory = await ethers.getContractFactory("uniswap")
    const uni = uniFactory.attach(taskArgs.addr)
    const [Account0,Account1] = await ethers.getSigners()
    console.log(`2 token contracts are connected`)
    

        
    // const Tx_0 = await token0.connect(Account0).approve(taskArgs.addr,"1000000000000000000000")
    // await Tx_0.wait()
    // const Tx_1 = await token1.connect(Account0).approve(taskArgs.addr,"1000000000000000000000")
    // await Tx_1.wait()
    // const Tx_3 = await token0.connect(Account1).approve(taskArgs.addr,"1000000000000000000000")
    // await Tx_3.wait()
    // const Tx_4 = await token1.connect(Account1).approve(taskArgs.addr,"1000000000000000000000")
    // await Tx_4.wait()
    // const Amount0 = await token0.allowance(Account0.address,taskArgs.addr)
    // const Amount1 = await token1.allowance(Account0.address,taskArgs.addr)
    // const Amount2 = await token0.allowance(Account1.address,taskArgs.addr)
    // const Amount3 = await token1.allowance(Account1.address,taskArgs.addr)
    // console.log(`allowance_0:Amount0:${Amount0} and Amount1:${Amount1}`)
    // console.log(`allowance_1:Amount0:${Amount2} and Amount1:${Amount3}`)


    const [reserve0, reserve1] = await uni.LookReseve()
    console.log(`origin contract pool token0:(${reserve0}) and token1:(${reserve1})`)
    console.log(`*******************add liquidity************************`)
    const tx0 = await uni.add_liquidity("10000000000000000000",
        "10000000000000000000",
        Account0.address)
    await tx0.wait()

    console.log(`account0 first add`)
    const account0_lp = await uni.getLPCoin(Account0.address)
    console.log(`now account0 lp:(${account0_lp})`)
    const [reserve0_add,reserve1_add] = await uni.LookReseve()
    console.log(`contract pool token0:(${reserve0_add}) and token1:(${reserve1_add})`)

    console.log(`*******************uniswap one token************************`)
    const [balance0_a1_before, balance1_a1_before] = await uni.getBalance(Account1.address);
    console.log(`Account1 before swap: token0(${balance0_a1_before}) | token1(${balance1_a1_before})`);
    
    const tx1 = await uni.connect(Account1).swap("1000000000000000000",0,Account1.address)
    await tx1.wait()

    console.log(`after account1 uniswap`)
    const [balance0_a1,balance1_a1] = await uni.getBalance(Account1.address)
    console.log(`now account1 token0:(${balance0_a1}) and token1:(${balance1_a1})`)
    
    const [reserve0_after,reserve1_after] = await uni.LookReseve()
    console.log(`contract pool token0:(${reserve0_after}) and token1:(${reserve1_after})`)



    console.log(`******************* swap two token ****************************`)

    const tx2 = await uni.connect(Account1).swap("1000000000000000000","3000000000000000000",Account1.address)
    await tx2.wait()
    const [reserve0_after2, reserve1_after2] = await uni.LookReseve()
    console.log(`contract pool token0:(${reserve0_after2}) and token1:(${reserve1_after2})`)

    console.log(`******************* remove liquidity ****************************`)
    const tx3 = await uni.connect(Account0).remove_liquidity(Account0.address)
    await tx3.wait()
    const account0_lp_final = await uni.getLPCoin(Account0.address)
    console.log(`final account0 lp:(${account0_lp_final})`)
    const [reserve0_final,reserve1_final] = await uni.LookReseve()
    console.log(`contract pool token0:(${reserve0_final}) and token1:(${reserve1_final})`)   
    console.log("             ======= interact over =====");

     
    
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