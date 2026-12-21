import { readChars } from "../utils.ts";

const program = readChars("./inputs/inputs02.txt")
// const dummyInput = "vbgyor";
// const program = dummyInput.split("");

const sequenceString = "roygbvroygbv"
const sequence = sequenceString.split("");
const startPos = "r";
let recentPos = startPos;
let distance = 0;

let i = 0;
let delta = 0;
let oldPosI = 0;
let newPosI = 0

console.log(sequence);


do{
    oldPosI = sequence.indexOf(recentPos);
    newPosI = sequence.indexOf(program[i]);
    delta = newPosI - oldPosI;
    if(delta <= 0){
        newPosI = sequence.indexOf(program[i], oldPosI + 1);
        delta = newPosI - oldPosI;
    }
    distance += delta;
    recentPos = program[i];
    delta = 0;
    i++;
} while (i < program.length);

console.log("Result ", distance); //3880