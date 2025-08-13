//SPDX-License-Identifier: MIT

pragma solidity ^0.8.20;
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MyToken01 is ERC20 {
    constructor() ERC20("MyToken_1", "token1") {
        _mint(msg.sender, 1000 * 10**decimals());
    }
    
    // 添加额外功能
    function burn(uint amount) public {
        _burn(msg.sender, amount);
    }
}