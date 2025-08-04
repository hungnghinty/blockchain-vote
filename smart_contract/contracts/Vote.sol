// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Vote {
    mapping(string => uint256) public votes;

    function vote(string memory name) public {
        votes[name]++;
    }

    function getVotes(string memory name) public view returns (uint256) {
        return votes[name];
    }
}   