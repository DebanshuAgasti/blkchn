import { block } from "./block.js"; 

describe('block', () => {
    it('contains data', () => {
        const data = 'block-data';
        const lastHash = 'last-hash';
        const timestamp = Date.now();
        const hash = 'current-hash';
        const blk = new block({data, lastHash, timestamp, hash});

        expect(blk.data).toBe(data);
        expect(blk.lastHash).toBe(lastHash);
        expect(blk.timestamp).toBe(timestamp);
        expect(blk.hash).toBe(hash);
    });
});

describe('genesis()', () => {
    it('returns a block instance', () => {
        const genesisBlock = block.genesis();
        expect(genesisBlock instanceof block).toBe(true);
    });
});

describe('mineBlock()', () => {
    it('creates a block with the correct data', () => {
        const lastBlock = block.genesis();
        const data = 'mined-data';
        const minedBlock = block.mineBlock({lastBlock, data});
});
});
