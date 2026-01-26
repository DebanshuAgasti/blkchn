import express from 'express';
import {Blockchain} from '../blockchain.js';
import { PubSub } from '../pubsub.js';

const app = express();
const blockchain = new Blockchain();
const pubsub = new PubSub({ blockchain });

const DEFAULT_PORT = 3000;
const ROOT_NODE_ADDRESS = `http://localhost:${DEFAULT_PORT}`;



app.use(express.json());



app.get('/api/blocks', (req, res) => {
  res.json(blockchain.chain);
});

app.post('/api/mine', (req, res) => {
  const { data } = req.body;

  blockchain.addBlock({ data });

  // realtime sync via PubNub
  pubsub.broadcastChain();

  res.redirect('/api/blocks');
});



const syncChains = async () => {
  try {
    const response = await fetch(`${ROOT_NODE_ADDRESS}/api/blocks`);
    const rootChain = await response.json();

    console.log('Replacing chain from root node');
    blockchain.replaceChain(rootChain);
  } catch (error) {
    console.error('Error syncing chains:', error.message);
  }
};


let PEER_PORT;

if (process.env.GENERATE_PEER_PORT === 'true') {
  PEER_PORT = DEFAULT_PORT + Math.ceil(Math.random() * 1000);
}

const PORT = PEER_PORT || DEFAULT_PORT;


app.listen(PORT, () => {
  console.log(`Listening at localhost:${PORT}`);

  // HTTP bootstrap sync only for peers
  if (PORT !== DEFAULT_PORT) {
    syncChains();
  }

  // PubNub sync (eventual consistency)
  setTimeout(() => {
    pubsub.broadcastChain();
  }, 1000);
});
