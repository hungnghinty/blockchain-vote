// src/index.ts
import express from "express";
import { web3, voteContract } from "./web3";

const app = express();
app.use(express.json());

let account: string;

web3.eth.getAccounts().then((accounts) => {
  account = accounts[0];
  console.log("🧾 Dùng account:", account);
});

// POST /vote
app.post("/vote", async (req, res) => {
  const { name } = req.body;
  try {
    await voteContract.methods.vote(name).send({ from: account });
    res.json({ message: `✅ Voted for ${name}` });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /vote/:name
app.get("/vote/:name", async (req, res) => {
  const { name } = req.params;
  try {
    const votes = await voteContract.methods.getVotes(name).call();
    res.json({ name, votes });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`🚀 Backend chạy tại http://localhost:${PORT}`)
);
