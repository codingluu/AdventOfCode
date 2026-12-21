import { readLines } from "../utils.ts";

const data = readLines("inputs/inputs_2025_05.txt");

const ranges = data.slice(0, data.indexOf(" "));
const ids = data.slice(data.indexOf(" ") + 1, data.length).map(Number);

const demoRanges = [ "3-5", "10-14", "16-20", "12-18" ]
const demoIds = [ "1", "5", "8", "11", "17", "32", "12", "18" ]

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

function countFreshIds(ranges: string[]): number{ // Set max exceeded mit Real Data
    const freshIds = new Set();

    for(let range of ranges){
        let from = Number(range.match(FROM));
        let to = Number(range.match(TO));
        for(let i = from; i <= to; i++){
            if(!freshIds.has(i)) freshIds.add(i);
        }
    }

    return freshIds.size;
}

// Funktion das nur prüft ob in der Range und dann einen Zähler hochzählt – 
// Nachteil: prüft nicht auf Duplikate (evtl. vorher Daten auf Duplikate prüfen und so säubern)

function cleanupRanges(ranges: string[]): string[]{
    ranges.sort(ascending);

    for(let line of ranges){
        line
    }
}

function ascending(a: string, b:string) {
  return Number(a.match(FROM)) - Number(b.match(FROM));
}

console.log(countFreshIds2(demoRanges));