// src/web3.ts
import Web3 from "web3";
import * as contractJson from "./abi/Vote.json"; // 👉 load ABI từ folder đúng

const web3 = new Web3("http://localhost:8545");

const contractABI = contractJson.abi;
const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // dán địa chỉ contract sau khi deploy

const voteContract = new web3.eth.Contract(contractABI as any, contractAddress);

export { web3, voteContract };
