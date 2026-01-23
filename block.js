import { GENESIS_DATA, MINE_RATE} from "./config.js";
import { cryptoHash } from "./crypto-hash.js";
export class Block {
    // this is the individual block in the blockchain
    constructor({ data, lastHash, timestamp, hash, nonce, difficulty }) {
        this.data = data;
        this.lastHash = lastHash;
        this.timestamp = timestamp;
        this.hash = hash;
        this.nonce = nonce;
        this.difficulty = difficulty ;
    }

    // function to create genesis block
    static genesis() {
        return new this(GENESIS_DATA);
    }

    static mineBlock({ lastBlock, data }) {
        let hash,timestamp;
        const lastHash = lastBlock.hash;
        let nonce = 0;
        let { difficulty } = lastBlock;

        do{
            nonce++;
            timestamp= Date.now();
            difficulty = Block.adjustDifficulty({ originalBlock: lastBlock, timestamp });
            hash = cryptoHash(timestamp, lastHash, data, nonce,difficulty);
        }while(hash.substring(0,difficulty) !== '0'.repeat(difficulty));
        
        return new this({
            data,
            lastHash,
            timestamp,
            difficulty,
            nonce,
            hash
            //hash: cryptoHash(timestamp, lastHash, data, nonce, difficulty)
        });
    }

    static adjustDifficulty({ originalBlock, timestamp }) {
        const { difficulty } = originalBlock;
        const diff = timestamp - originalBlock.timestamp;

        if (diff > MINE_RATE) return difficulty - 1;
        return difficulty + 1;
    }

}

