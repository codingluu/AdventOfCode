import { readDataSplit } from "../utils.ts";

const data = readDataSplit("inputs/inputs_2025_02.txt", ",");

const FROM = /\b\d+\b(?=-)/;
const TO = /(?<=-)\d+/;

function invalidCheck(value: number): boolean{
    let stringToCheck = value.toString();
    let length = stringToCheck.length;
    if(length % 2 !== 0){
        return false
    }
    return (stringToCheck.slice(0, length / 2) === stringToCheck.slice(length / 2, length));
}

function checkRange(range: string): number{
    let from = Number(range.match(FROM));
    let to = Number(range.match(TO));
    let sum = 0;

    for(let i = from; i <= to; i ++){
        if(invalidCheck(i)){
            sum += i;
        };
    }

    return sum;
}  

function doAll(): number{
    let sum = 0;
    for(let element of data){
        sum += checkRange(element);
    }
    return sum;
}

function invalidCheck2(value: number): boolean{
    let maxSeqLength =  Math.floor(value.toString().length / 2);
    let valueString = value.toString();

    for(let sqlLength = maxSeqLength; sqlLength >= 2; sqlLength--){
        return valueString.slice(sqlLength, valueString.length).includes(valueString.slice(0, sqlLength));
    }
    return false;
}

function checkRange2(range: string): number{
    let from = Number(range.match(FROM));
    let to = Number(range.match(TO));
    let sum = 0;

    for(let i = from; i <= to; i ++){
        if(invalidCheck(i)){
            sum += i;
        };
    }

    return sum;
}  

function doAll2(): number{
    let sum = 0;
    for(let element of data){
        sum += checkRange(element);
    }
    return sum;
}

console.log(doAll()) // Part 1: 13108371860
// console.log(doAll2()) // Part 2: 
