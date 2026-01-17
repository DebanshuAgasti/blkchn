import { cryptoHash } from "./crypto-hash.js";

describe("cryptoHash()", () => {
    it('generates the same hash for the inputs in any order', 
        ()=>{
            expect(cryptoHash('foo', 'bar', 'baz'))
            .toEqual(cryptoHash('baz', 'foo', 'bar'));
        }
    );

    it('generates a SHA-256 hash', () => {
        expect(cryptoHash('foo'))
        .toEqual('2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae');
    });


});
