import { GENESIS_DATA } from "./config.js";
import { cryptoHash } from "./crypto-hash.js";
export class block {
    // this is the individual block in the blockchain
    constructor({ data, lastHash, timestamp, hash }) {
        this.data = data;
        this.lastHash = lastHash;
        this.timestamp = timestamp;
        this.hash = hash;
    }

    // function to create genesis block
    static genesis() {
        return new this(GENESIS_DATA);
    }

    static mineBlock({ lastBlock, data }) {
        const timestamp = Date.now();
        const lastHash = lastBlock.hash;

        return new this({
            data,
            lastHash,
            timestamp,
            hash: cryptoHash(timestamp, lastHash, data)
        });
    }

}

