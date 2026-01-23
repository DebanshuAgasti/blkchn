// The config file stores the global variables and environment settings
// the variables in screaming snake case to differentiate them from other variables
export const MINE_RATE = 1000; //in ms
const INITIAL_DIFFICULTY = 3;

export const GENESIS_DATA = {
    timestamp: 1,
    lastHash: '----',
    hash: 'genesis-hash',
    data: [],
    difficulty: INITIAL_DIFFICULTY,
    nonce: 0
};

