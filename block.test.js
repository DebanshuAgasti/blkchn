import { Block } from "./block.js"; 
import { GENESIS_DATA, MINE_RATE } from "./config.js";
import { cryptoHash } from "./crypto-hash.js";
import { hexToBinary } from "./block.js";

describe('block', () => {
    const data = 'block-data';
    const lastHash = 'last-hash';
    const timestamp = 2000;
    const hash = 'current-hash';
    const nonce = 1;
    const difficulty = 1;
    const block = new Block({data, lastHash, timestamp, hash, nonce, difficulty});
    
    it('contains data', () => {
        expect(block.data).toBe(data);
        expect(block.lastHash).toBe(lastHash);
        expect(block.timestamp).toBe(timestamp);
        expect(block.nonce).toBe(nonce);
        expect(block.difficulty).toBe(difficulty);
    });


describe('genesis()', () => {
    const genesisBlock = Block.genesis();

    it('returns a block instance', () => {
        expect(genesisBlock instanceof Block).toBe(true);
    });
    it('returns the genesis data', () => {
        expect(genesisBlock).toEqual(GENESIS_DATA);
    });
});

describe('mineBlock()', () => {
    const lastBlock = Block.genesis();
    const data = 'mined-data';
    const minedBlock = Block.mineBlock({lastBlock, data});

    it('creates a block with the correct data', () => {
        expect(minedBlock instanceof Block).toBe(true);
    });

    it('sets the `lastHash` to be the `hash` of the lastBlock', () => {
        expect(minedBlock.lastHash).toEqual(lastBlock.hash);
    });

    it('sets the data', () => {
        expect(minedBlock.data).toEqual(data);
    });

    it('creates a `timestamp`', () => {
        expect(minedBlock.timestamp).not.toEqual(undefined);
    });

    it('creates a SHA-256 `hash` based on the proper inputs', ()=>
    {
        expect(minedBlock.hash).toEqual(
            cryptoHash(
                minedBlock.timestamp,
                minedBlock.lastHash,
                data,
                minedBlock.nonce,
                minedBlock.difficulty
            )
        );
    });

    it('sets a `hash` that meets the difficulty criteria', () => {
        // hash converted to binary before the leading zeros matching
        expect(hexToBinary(minedBlock.hash).substring(0, minedBlock.difficulty))
        .toEqual('0'.repeat(minedBlock.difficulty));
    });
    
    it('adjusts the difficulty', () => {
        const possibleRes = [lastBlock.difficulty + 1, lastBlock.difficulty - 1];
        expect(possibleRes.includes(minedBlock.difficulty)).toBe(true);
    });


});

describe ('adjustDifficulty()', () => {
    it('raises the difficulty for a quickly mined block', () => {
        expect(Block.adjustDifficulty(
            {
                originalBlock : block, 
                timestamp : block.timestamp + MINE_RATE - 100
            })).toEqual(block.difficulty + 1);
    });

    it('lowers the difficulty for a slowly mined block', () => {
        expect(Block.adjustDifficulty(
            {
                originalBlock : block, 
                timestamp : block.timestamp + MINE_RATE + 100
            })).toEqual(block.difficulty - 1);
    });
});

});