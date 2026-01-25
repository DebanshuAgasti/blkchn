import express from 'express';
import { Blockchain } from '../blockchain.js';
import { PubSub } from '../pubsub.js';


const app = express();
app.use(express.json());
const blockchain = new Blockchain();
const pubsub = new PubSub();

setTimeout(() => {
    pubsub.broadcastChain();
}, 1000);


app.get('/api/blocks', (req, res) => {
    res.json(blockchain.chain);
});

app.post('/api/mine', (req, res) => {
    const { data = [] } = req.body;
    blockchain.addBlock({ data });
    res.redirect('/api/blocks');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
});