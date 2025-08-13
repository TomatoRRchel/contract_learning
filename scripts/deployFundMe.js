const {ethers} = require("hardhat")

async function main(){
    const fundMeFactory = await ethers.getContractFactory("FundMe")
    const fundMe = await fundMeFactory.deploy()
    fundMe.waitForDeployment()
    console.log(`contract deploy at ${fundMe.target}`)
    // if(hre.network,config.chainID==11155111)
// {  
      await fundMe.deploymentTransaction().wait(10)
    console.log("*****wait 5 block time*****")
// }
    await hre.run("verify:verify",{
        address:fundMe.target,
        constructionArguments:[],
    })
    // verify(fundMe.target,[])
    const [Account0,Account1] = await ethers.getSigners()
    const fundTx = await fundMe.fund({value:ethers.parseEther("0.00000000000003")})
    await fundTx.wait()
    const balance0 = await ethers.provider.getBalance(fundMe.target)
    console.log(`2 accounts are ${Account0.address} and ${Account1.address}`)
    console.log(`now contract balance is ${balance0}`)

    const fundTx1 = await fundMe.connect(Account1).fund({value:ethers.parseEther("0.00000000000002")})
    await fundTx1.wait()

    const balance1 = await ethers.provider.getBalance(fundMe.target)
    console.log(`now contract balance is ${balance1}`)

    const Amount0 = await fundMe.fundersToAmount(Account0.address)
    const Amount1 = await fundMe.fundersToAmount(Account1.address)

    console,log(`Amount0:${Amount0}`)
    console,log(`Amount0:${Amount1}`)   


}

async function verify(addr,arg) {


}

main().then().catch(
    (error) => {
        console.error(error)
        process.exit(1)
    })