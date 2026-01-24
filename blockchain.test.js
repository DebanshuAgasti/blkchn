import { Blockchain } from './blockchain.js';
import { cryptoHash } from './crypto-hash.js';
import { Block } from './block.js';
import { jest } from '@jest/globals';

describe('Blockchain', () => {
  let blockchain, newChain, originalChain;

  beforeEach(() => {
    blockchain = new Blockchain();
    originalChain = blockchain.chain;
    newChain = new Blockchain();

    // Adding the stubs quiets the output during testing eg. printing the chain which is substituted.
    errorStub = jest.fn();
    logStub = jest.fn();
    global.console.error = errorStub;
    global.console.log = logStub;
  });

  it('contains a `chain` Array instance', () => {
    expect(blockchain.chain instanceof Array).toBe(true);
  });

  it('starts with the genesis block', () => {
    expect(blockchain.chain[0]).toEqual(Block.genesis());
  });

  it('adds a new block to the chain', () => {
    const newData = 'foo bar';
    blockchain.addBlock({ data: newData });

    expect(blockchain.chain.at(-1).data).toEqual(newData);
  });

   // checking validity of the blockchain
  describe('isValidChain()', () => {
    describe('when the chain does not start with the genesis block', () => {
      it('returns false', () => {
        blockchain.chain[0] = { data: 'fake-genesis' };

        expect(Blockchain.isValidChain(blockchain.chain)).toBe(false);
      });
    });

    describe('when the chain starts with the genesis block and has multiple blocks', () => {
      beforeEach(() => {
        blockchain.addBlock({ data: 'Bears' });
        blockchain.addBlock({ data: 'Beets' });
        blockchain.addBlock({ data: 'gyaat' });
      });

      describe('and a lastHash reference has changed', () => {
        it('returns false', () => {
          blockchain.chain[2].lastHash = 'broken-lastHash';
          expect(Blockchain.isValidChain(blockchain.chain)).toBe(false);
        });
      });

      describe('and the chain contains a block with an invalid field', () => {
        it('returns false', () => {
          blockchain.chain[2].data = 'some-bad-and-evil-data';

          expect(Blockchain.isValidChain(blockchain.chain)).toBe(false);
        });
      });

      describe('and the chain contains a block with a jumped difficulty', () => {
        it('returns false', () => {
          const lastBlock = blockchain.chain[blockchain.chain.length - 1];
          const lastHash = lastBlock.hash;
          const timestamp = Date.now();
          const nonce = 0;
          const data = 'Random data';
          const difficulty = lastBlock.difficulty - 3; // Jumping difficulty  
          const hash = cryptoHash(timestamp, lastHash, data, nonce, difficulty);
          const badBlock = new Block({
            timestamp,
            lastHash,
            hash,
            nonce,
            difficulty,
            data
          });
          blockchain.chain.push(badBlock);
          expect(Blockchain.isValidChain(blockchain.chain)).toBe(false);
        });
      });
      describe('and the chain does not contain any invalid blocks', () => {
        it('returns true', () => {
          expect(Blockchain.isValidChain(blockchain.chain)).toBe(true);
        });
      });
    });
  });

  // testing for chain replacement
  describe('replaceChain()', ()=>{

    
    describe('When the new chain is not longer',()=>{
      it('Doesnot replace the chain :',()=>{
        newChain.chain[0] = { data: 'fake-genesis' }; // showing that the same length new chain is 
                                                      // 'different' from the original chain
        blockchain.replaceChain(newChain.chain);
        expect(blockchain.chain).toEqual(originalChain);
      });

      it('Logs an error',()=>
      {
        blockchain.replaceChain(newChain.chain);
        expect(errorStub).toHaveBeenCalled();
      });
    });
    
    describe('When the new chain is longer',()=>{

      beforeEach(() => {
        newChain.addBlock({ data: 'Bears' });
        newChain.addBlock({ data: 'Beets' });
        newChain.addBlock({ data: 'gyaat' });
      });

      describe('and the chain is invalid',()=>{
        beforeEach(() => {
        newChain.chain[2].hash = 'laudial-paris';
        });
        it('Doesnot replace the chain :',()=>{
          blockchain.replaceChain(newChain.chain);
          expect(blockchain.chain).toEqual(originalChain);
        });
      });

      describe('and the chain is valid',()=>{
        it('Replaces the chain :',()=>{
          blockchain.replaceChain(newChain.chain);
          expect(blockchain.chain).toEqual(newChain.chain);
        });

        it('Logs the chain replacement :',()=>
        {
          blockchain.replaceChain(newChain.chain);
          expect(logStub).toHaveBeenCalled();
        });
      });
      
    });
  });
});