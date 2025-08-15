//SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;
import {IERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "./Math.sol";

// interface IERC20 {
//     function transfer(address to, uint256 _amount) external returns (bool);
//     function transferFrom(address from, address to, uint256 _amount) external returns (bool);
//     function balanceOf(address account) external view returns (uint256);
//     function approve(address spender, uint256 _amount) external returns (bool);
//     function allowance(address owner, address spender) external view returns (uint256);
// }

contract uniswap {
    using Math for uint;
    IERC20 public immutable token0;
    IERC20 public immutable token1;
    mapping(address => uint256) public liquidity_coin;
    uint256 public constant MINI_LIQUIDITY = 10 ** 3;

    constructor(address _token0, address _token1) {
        token0 = IERC20(_token0);
        token1 = IERC20(_token1);
    }

    string name = "LP";
    string symbol = "LP";
    uint256 totalSupply;
    uint256 reserve0;
    uint256 reserve1;

    function add_liquidity(
        uint256 _amount0,
        uint256 _amount1,
        address from
    ) external returns (uint256 _liquidity) {
        require(msg.sender == from, "only account-owner enable");
        (uint256 _reserve0, uint256 _reserve1) = LookReseve();
        token0.transferFrom(from, address(this), _amount0);
        token1.transferFrom(from, address(this), _amount1);
        if (totalSupply == 0) {
            _liquidity = sqrt(_amount0 * _amount1).sub(MINI_LIQUIDITY);
        } else {
            _liquidity = min(
                (_amount0 * totalSupply) / _reserve0,
                (_amount1 * totalSupply) / _reserve1
            );
        }
        _mint(from, _liquidity);
        update(_reserve0.add(_amount0), _reserve1.add(_amount1));
    }

    function remove_liquidity(
        address from
    ) external returns (uint256 _amount0, uint256 _amount1) {
        require(msg.sender == from, "only account-owner enable");
        require(liquidity_coin[from] != 0, "you don't have lpcoin");
        uint256 _liquidity = liquidity_coin[from];
        (uint256 _reserve0, uint256 _reserve1) = LookReseve();
        _amount0 = (_liquidity * _reserve0) / totalSupply;
        _amount1 = (_liquidity * _reserve1) / totalSupply;

        require(
            _amount0 > 0 && _amount1 > 0,
            "UniswapV2: INSUFFICIENT_LIQUIDITY_BURNED"
        );
        _burn(msg.sender, _liquidity);
        token0.transfer(from, _amount0);
        token1.transfer(from, _amount1);
        update(_reserve0.sub(_amount0), _reserve1.sub(_amount1));
    }

    function swap(uint256 _amount0, uint256 _amount1, address from) external {
        uint256 amount0In;
        uint256 amount1In;
        require(msg.sender == from, "only owner");
        require(_amount0 >= 0 && _amount1 >= 0, "only can exchange one coin");
        (uint256 _reserve0, uint256 _reserve1) = LookReseve();
        require(
            _amount0 < _reserve0 && _amount1 < _reserve1,
            "reserve not enough"
        );

        if (_amount0 > 0 && _amount1 == 0) {
            token0.transfer(from, _amount0);
            amount0In = getAmountIn(_amount0, _reserve0, _reserve1);
            token1.transferFrom(from, address(this), amount0In);
        }
        if (_amount1 > 0 && _amount0 == 0) {
            token1.transfer(from, _amount0);
            amount1In = getAmountIn(_amount1, _reserve1, _reserve0);
            token0.transferFrom(from, address(this), amount1In);
        }
        if (_amount0 > 0 && _amount1 > 0) {
            token0.transfer(from, _amount0);
            token1.transfer(from, _amount1);

            //  .../
            amount0In = _amount0.mul(1000) / 997 + 1;
            amount1In = _amount1.mul(1000) / 997 + 1;
            token0.transferFrom(from, address(this), amount0In);
            token1.transferFrom(from, address(this), amount1In);
        }

        update(
            _reserve0 - _amount0 + amount0In,
            _reserve1 - _amount1 + amount1In
        );
    }

    function getAmountIn(
        uint256 _amount,
        uint256 _reserve0,
        uint256 _reserve1
    ) internal pure returns (uint256 in_coin) {
        // uint256 k=_reserve0.mul(_reserve1);
        // uint256 out_coin =_reserve0-_amount;
        // in_coin = k / (out_coin - _reserve1) + 1;
        uint256 top = _reserve1.mul(_amount).mul(1000);
        uint256 bottom = (_reserve0 - _amount).mul(997);
        in_coin = top / bottom + 1;
        //k/
        // r0*r1/(r0-o0)-r1
        // (r0*r1 - r0*r1+r1*o0 )/(r0-o0)
        //[r1*o0 )/(r0-o0) ]/0.997
    }

    function _mint(address to, uint256 num) internal {
        totalSupply = totalSupply.add(num);
        liquidity_coin[to] = liquidity_coin[to].add(num);
    }

    function _burn(address to, uint256 num) internal {
        totalSupply = totalSupply.sub(num);
        liquidity_coin[to] = liquidity_coin[to].sub(num);
    }

    function update(uint256 _reserve0, uint256 _reserve1) internal {
        reserve0 = _reserve0;
        reserve1 = _reserve1;
    }

    // function test(address from,address to, uint256 _amount) external returns (bool) {
    //     require(msg.sender==from,"only account-owner enable");
    //     return token0.transferFrom(from,to, _amount);
    // }
    // function transferToken(address to, uint256 _amount) external returns (bool) {
    //     return token0.transfer(to, _amount);
    // }

    function getLPCoin(
        address account
    ) external view returns (uint256 _amount) {
        _amount = liquidity_coin[account];
    }

    // 查询余额
    function LookReseve() public view returns (uint256, uint256) {
        return (
            IERC20(token0).balanceOf(address(this)),
            IERC20(token1).balanceOf(address(this))
        );
    }

    function sqrt(uint y) internal pure returns (uint z) {
        if (y > 3) {
            z = y;
            uint x = y / 2 + 1;
            while (x < z) {
                z = x;
                x = (y / x + x) / 2;
            }
        } else if (y != 0) {
            z = 1;
        }
    }

    function min(uint x, uint y) internal pure returns (uint z) {
        z = x < y ? x : y;
    }

    function getBalance(
        address account
    ) external view returns (uint256, uint256) {
        return (
            IERC20(token0).balanceOf(account),
            IERC20(token1).balanceOf(account)
        );
    }

    // 查询授权额度
    function getContractAllowance(
        address owner
    ) external view returns (uint256, uint256) {
        return (
            IERC20(token0).allowance(owner, address(this)),
            IERC20(token1).allowance(owner, address(this))
        );
    }
}
