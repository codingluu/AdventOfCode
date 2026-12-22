import { readLines } from "../utils.ts";

const data = readLines("inputs/inputs_2025_05.txt");

const ranges = data.slice(0, data.indexOf(" "));
const ids = data.slice(data.indexOf(" ") + 1, data.length);

const FROM = /\b\d+\b(?=-)/;
const TO = /(?<=-)\d+/;

const freshness = new Map<number, boolean>(); 

function freshCheck(id: number, ranges: string[]): boolean{
    for(let line of ranges){
        if(id >= Number(line.match(FROM)) && id <= Number(line.match(TO))){
            return true;
        } else continue;
    }
    return false;
}

function isFresh(id: number): boolean{
    const cached = freshness.get(id);
    if(cached !== undefined) return cached;

    const result = freshCheck(id, ranges);
    freshness.set(id, result);
    // console.log(freshness)
    return result;
}

function countFreshIdsInRange(ids: string[]): number{
    let sum = 0;
    
    for(let id of ids){
        if(isFresh(Number(id))) sum ++;
    }
    
    return sum; // 770
}

function countFreshIdsCleaned(ranges: string[]): number{
    let sum = 0;
    for(let range of ranges) sum += Number(range.match(TO)) - Number(range.match(FROM)) + 1;

    return sum;
}

function cleanupRanges(ranges: string[]): string[]{
    let sortedRanges = ranges.toSorted(ascending);

    for(let i = 0; i < sortedRanges.length - 1; i++){
        if(Number(sortedRanges[i].match(TO)) >= Number(sortedRanges[i + 1].match(FROM))){
            sortedRanges[i] = String(sortedRanges[i].match(FROM)) + "-" + String(Math.max(Number(sortedRanges[i].match(TO)), Number(sortedRanges[i + 1].match(TO))));
            sortedRanges[i + 1] = "0-0";
            sortedRanges.sort(ascending);
        }
    }

    return sortedRanges.filter(isEmpty);
}

function ascending(a: string, b:string) {
  return Number(a.match(FROM)) - Number(b.match(FROM));
}

function isEmpty(value: string) {
  return value !== "0-0";
}

// console.log(countFreshIdsInRange(ids)); // Part 1: 770
console.log(countFreshIdsCleaned(cleanupRanges(ranges))); // Part 2: 357674099117260
