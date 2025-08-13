const { task } = require("hardhat/config")

task("deploy-contract","-----********deploy and verify******-----").setAction(async (taskArgs, hre) => {
    const fundMeFactory = await ethers.getContractFactory("FundMe")
    const fundMe = await fundMeFactory.deploy()
    fundMe.waitForDeployment()
    console.log(`contract deploy at ${fundMe.target}`)
    // if(hre.network,config.chainID==11155111)
    // {  
    await fundMe.deploymentTransaction().wait(5)
    console.log("*****wait 5 block time*****")
    // }
    await hre.run("verify:verify", {
        address: fundMe.target,
        constructionArguments: [],
    })
})

module.exports = {}