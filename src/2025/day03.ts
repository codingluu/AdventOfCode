import { readLines, readMap } from "../utils.ts";

const data = readMap("inputs/inputs_2025_03.txt");


function findHighestJoltage(line: string[]): number{
    const numberLine = line.map(Number);
    
    let highest = Math.max(...numberLine.slice(0, numberLine.length - 1));
    let iOfHighest = numberLine.indexOf(highest);

    let secHighest = Math.max(...numberLine.slice(iOfHighest + 1, numberLine.length));

    return Number(String(highest) + String(secHighest));
}

function findHighestJoltagesByAmountOfBatteries(line: string, amountBatteries: number): number{
    const numberLine = line.split("").map(Number);

    if(amountBatteries <= 0){
        return 0;
    }
    
    let highest = Math.max(...numberLine.slice(0, numberLine.length - amountBatteries + 1));
    const iOfHighest = numberLine.indexOf(highest);

    return highest * 10 ** (amountBatteries - 1) + findHighestJoltagesByAmountOfBatteries(line.slice(iOfHighest + 1, line.length), amountBatteries - 1);
}

let joltageSum1 = 0;

for(let line of data){
    joltageSum1 += findHighestJoltage(line);
}
console.log("Summe Part 1 ist: ", joltageSum1); // Part 1: 17311

let joltageSum2 = 0;

for(let line of data){
    joltageSum2 += findHighestJoltagesByAmountOfBatteries(String(line.join("")), 12);
}

console.log("Summe Part 2 ist: ", joltageSum2); // Parte 2: 171419245422055
