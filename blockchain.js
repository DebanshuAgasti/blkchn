import { Block } from './block.js';
import { cryptoHash } from './crypto-hash.js';

export class Blockchain {
    constructor() {
        // Initializes the chain with the static genesis block
        this.chain = [Block.genesis()];
    }

    addBlock({ data }) {
        const newBlock = Block.mineBlock({
            lastBlock: this.chain.at(-1),
            data
        });

        this.chain.push(newBlock);
    }

    static isValidChain(chain) {
        // 1. Check if the genesis block matches
        if (JSON.stringify(chain[0]) !== JSON.stringify(Block.genesis())) {
            return false;
        }

        for (let i = 1; i < chain.length; i++) {
            const actualLastHash = chain[i - 1].hash;
            const lastDifficulty = chain[i - 1].difficulty;

            const { timestamp, lastHash, data, hash,nonce,difficulty} = chain[i];

            if (lastHash !== actualLastHash) return false;

            const validatedHash = cryptoHash(timestamp, lastHash, data, nonce,difficulty);
            
            if (hash !== validatedHash) return false;

            if(Math.abs(lastDifficulty - difficulty) > 1) return false;
        }
        return true;
    }

    replaceChain(chain)
    {
        if(chain.length <= this.chain.length)
            {
                console.error("The incoming chain must be longer");
                return ;
            } 
        
        if(!Blockchain.isValidChain(chain)) 
            {
                console.error("The incoming chain is not valid");
                return;
            }
        this.chain = chain;
    
        console.log('Replacing the chain with :',chain);


    }
}