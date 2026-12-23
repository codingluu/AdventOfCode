import { readGrid, readLinesWithoutTrim } from "../utils.ts";

const data = readGrid("inputs/inputs_2025_06.txt");
const dataString = readLinesWithoutTrim("inputs/inputs_2025_06.txt");

type Rechnung = { values: number[], operator: string };


function transposeData(input: string[][]): Rechnung[]{
    const zeilen: Rechnung[] = [];
    for(let y = 0; y < input[0].length; y++){
        const zeile: number [] = [];
        let operator = "";
        for(let x = 0; x < input.length - 1; x++){
            zeile.push(Number(input[x][y]));
        }
        operator = input[input.length - 1][y];
        zeilen.push({values: zeile, operator });
    }
    return zeilen;
}

function transposeDataCephalopodWay(input: string[]): Rechnung[]{
    const zeilen: Rechnung[] = [];
    const SPACES = /\s+/
    const OPERATOR = /[+*]/
    const OPERATORWITHWHITESPACE = /[\+\*]\s+/
    const amountOfValuesInCalculations = input.length - 2;
    const amountOfCalculations = input[0].trim().split(SPACES).length;

    const operatorLine = input[input.length - 1].trim().split(SPACES);

    let startIndex = 0;
    
    for(let x = 0; x < amountOfCalculations; x++){
        let maxDigitsWithinRow = 0;
        if(x != amountOfCalculations - 1) maxDigitsWithinRow = String(input[input.length - 1].slice(startIndex).match(OPERATORWITHWHITESPACE)).length - 1;
        else maxDigitsWithinRow = String(input[input.length - 1].slice(startIndex).match(OPERATORWITHWHITESPACE)).length;

        const tempValues = [];
        let numberString = "";
        
        for(let i = maxDigitsWithinRow - 1; i >= 0; i--){
            for(let y = 0; y <= amountOfValuesInCalculations; y++){
                let numberToAdd = input[y][i + startIndex];
                if(numberToAdd === " ") continue;
                else   numberString += numberToAdd;
            }
            tempValues.push(Number(numberString));
            // console.log(tempValues);
            numberString = "";
        }
        
        zeilen.push({values: tempValues, operator: operatorLine[x]});
        // console.log(zeilen);
        startIndex += maxDigitsWithinRow + 1;
    }

    return zeilen;
} 

function calculateLine(line: Rechnung): number{
    let sum = 0;
    switch (line.operator) {
        case "+":
            line.values.forEach((el) => sum += el);
            return sum;
            
        case "*":
            sum = 1;
            line.values.forEach((el) => sum *= el);
            return sum;

        default:
            return 0;
    }

}

function calculateData(): number{
    let sum = 0;
    for(let line of (transposeData(data))){
        sum += calculateLine(line);
    }
    return sum;
}

function calculateDataCephalopodWay(): number{
    const dataT = transposeDataCephalopodWay(dataString);
    let sum = 0;
    for(let line of (dataT)){
        sum += calculateLine(line);
    }
    return sum;
}

console.log(calculateData()); // Part 1: 5361735137219
console.log(calculateDataCephalopodWay()); // Part 2: 11744693538946
