const { task } = require("hardhat/config")

task("deploy-uni","-----********deploy and verify******-----")
.setAction(async (taskArgs, hre) => {
    const token0 = "0xee2D67B86eA695404D1C1ebd2960d149D8CFd9f0"
    const token1 = "0x25aD87824f0222a9C178C5BB3d53fc945ef8c51f"
    const uniFactory = await ethers.getContractFactory("uniswap")

    const uniswap = await uniFactory.deploy(token0,token1)
    await uniswap.waitForDeployment()
    console.log(`contract deploy at ${uniswap.target}`)
    // if(hre.network,config.chainID==11155111)
    // {  
    await uniswap.deploymentTransaction().wait(5)
    console.log("*****wait 5 block time*****")
    // }
    await hre.run("verify:verify", {
        address: uniswap.target,
        constructionArguments: [token0,token1],
    })
})

module.exports = {}