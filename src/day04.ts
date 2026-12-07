import { readMap } from "./utils.ts";

const data = readMap("inputs/inputs04_demo.txt");

// for(let line of data){
//     console.log(line, " ", getLenghtOfSequence(line));
// }

function getLenghtOfSequence(line: string[]): number | undefined{
    const lineLength = line.length;
    let seqLenght = line.length;
    let smallestSeq = lineLength;
    for(let i = 0; i < line.length; i++){
        let seq = line.slice(0, seqLenght);
        // let endOfSeqToCheckIn = (2*seqLenght);
        let matches = matchCheck(seq, line);
        if(matches >= seqLenght){
            smallestSeq = seqLenght;
        }
        seqLenght --;
    }
    return smallestSeq;
}

function matchCheck(seq: string[], line: string[]):number{
    if(seq.length == line.length){
        return 0;
    }
    let match = 0;
    let endOfSeqToCheckIn = Math.min(seq.length*2, line.length);
    let startOfSeqToCheckIn = seq.length;
    let seqToCheckIn = line.slice(startOfSeqToCheckIn, endOfSeqToCheckIn);


    for(let j = 0; j < Math.floor((line.length) - 1 / seq.length); j++){
        if(startOfSeqToCheckIn > line.length || seqToCheckIn.length == 0){
            break;
        }
        for(let i = 0; i < (line.length - seq.length); i++){
            if(seq[i] == seqToCheckIn[i] || seqToCheckIn[i] === "?" || seq[i] === "?" ){
                match++
            } else{
                break;
            }
        }
        startOfSeqToCheckIn += seq.length;
        endOfSeqToCheckIn = Math.min(endOfSeqToCheckIn + seq.length, line.length);
        seqToCheckIn = line.slice(startOfSeqToCheckIn, endOfSeqToCheckIn);
        if(match == 0){
            break;
        }
    }
    return match;
}

console.log(getLenghtOfSequence(["r", "g", "b", "x", "r", "g", "b", "?"]));
// console.log(getLenghtOfSequence(["?", "r", "v"]));

