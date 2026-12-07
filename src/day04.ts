import { readMap } from "./utils.ts";

const data = readMap("inputs/inputs04_demo.txt");

// for(let line of data){
//     getLenghtOfSequence(line)
// }

function getLenghtOfSequence(line: string[]): number | undefined{
    const lineLength = line.length;
    let seqLenght = line.length;
    for(let i = 0; i < line.length; i++){
        let seq = line.slice(0, seqLenght);
        // let endOfSeqToCheckIn = (2*seqLenght);
        if(matchCheck(seq, line) == seqLenght){
            return seqLenght;
        }
        seqLenght --;
    }
}

function matchCheck(seq: string[], line: string[]):number{
    let match = 0;
    let endOfSeqToCheckIn = (seq.length*2);
    let seqToCheckIn = line.slice(seq.length, endOfSeqToCheckIn);

    for(let j = 0; j < Math.floor(line.length / seq.length, ); j++){
        for(let i = 0; i < seq.length; i++){
            if(seq[i] == seqToCheckIn[i] || seqToCheckIn[i] === "?" || seq[i] === "?" ){
                match++
            }
        }
    }
    return match;
}

console.log(getLenghtOfSequence(["r", "g", "b", "x", "r", "g", "b", "x", "x"]));
// console.log(getLenghtOfSequence(["?", "r", "v"]));

