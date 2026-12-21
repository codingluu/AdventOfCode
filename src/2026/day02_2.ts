import { readChars } from "../utils.ts";

const program = readChars("./inputs/inputs02.txt");
// const dummyInput = "vbgyor";
// const program = dummyInput.split("");

const sortedProgram = [];


const sequenceString = "roygbvroygbv"
const sequence = sequenceString.split("");
const sortedSequence: string[] = [];
sortedSequence.push(sequence[0]);
sortedSequence.push(... sequence.slice(1, sequence.length).toSorted((a, b) => sequence.indexOf(b) - sequence.indexOf(a)));
const uniqueSortedSequence = [...new Set(sortedSequence)];
const startPos = "r";
let recentPos = startPos;
let distance = 0;

let i = 0;
let delta = 0;
let oldPosI = 0;
let newPosI = 0

console.log(sortedSequence);

for(let k = 0; k < 6; k++){
    for(let j = 0; j < program.length; j++){
        if(uniqueSortedSequence[k] == program[j]){
            sortedProgram.push(program[j]);
        }
    };
}

do{
    oldPosI = sequence.indexOf(recentPos);
    newPosI = sequence.indexOf(sortedProgram[i]);
    delta = newPosI - oldPosI;
    if(delta <= 0){
        newPosI = sequence.indexOf(sortedProgram[i], oldPosI + 1);
        delta = newPosI - oldPosI;
    }
    distance += delta;
    recentPos = sortedProgram[i];
    delta = 0;
    i++;
} while (i < sortedProgram.length);

console.log("Result ", distance); // 6391
