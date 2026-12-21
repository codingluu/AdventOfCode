import { readLinesAsOneLine, readMap } from "../utils.ts";

const data = readMap("inputs/inputs04.txt");

function getLenghtOfSequence(line: string[]):number{
    for(let L = 1; L < line.length; L++){
        if(fitsLength(line, L)){
            return L;
        }
    }
    return line.length;
}

function fitsLength(line: string[], L: number): boolean{
    for(let start = 0; start <= L - 1; start++){
        let known: string = "";
    
        for(let i = start; i < line.length; i += L){
            if(line[i] === "?"){
                continue;
            }

            if(known == ""){
                known = line[i];
            } else if(line[i] != known){
                return false;
            }
        }
    }
    return true;
}

let commands = 0;

for(const line of data){
    commands += getLenghtOfSequence(line);
}

console.log(commands, " Commands Part 1"); // 8122

console.log(getLenghtOfSequence(readLinesAsOneLine("inputs/inputs04.txt")), " Commands Part 2"); // 1902