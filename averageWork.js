import { Blockchain } from "./blockchain.js";

const blockchain = new Blockchain();

blockchain.addBlock({data: 'initial-data'});

let prevTime, nextTime, nextblk,diff,average;

const times = [];

for(let i=0;i<10000;i++)
{
    prevTime = blockchain.chain.at(-1).timestamp;
    blockchain.addBlock({data: `block-${i}`});
    nextTime = blockchain.chain.at(-1).timestamp;
    times.push(nextTime - prevTime);
    average = times.reduce((a,b)=>{return a+b},0)/times.length;
    
    console.log(`Block ${i+1} mined in ${nextTime - prevTime} ms | Average time : ${average} ms`);
}