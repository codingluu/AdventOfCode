import { readLines } from "./utils.ts"

const data: string[] = readLines("inputs/inputs06.txt");
// const data: string[] = readLines("inputs/inputs06_demo.txt");

// regex für values \b\d+(?=-)

// regex für links (?<=[-,])\s*\K[0-9]+

const dict: Record<number, number[]> = {};

// Hauptprogram

for(const line of data) {
    const [left, right] = line.split("-");
    const value = Number(left);
    const links = right.split(",").map(s => Number(s.trim()));
    writeValues(value, links);
}

// console.log(dict);

// Grid bauen (mit Reverse Zuordnung)
for(const [valueStr, links] of Object.entries(dict)){
    const value = Number(valueStr);
    for(const link of links){
        if(!dict[link]?.includes(value)){
            addLinkToValue(link, value);
        }
    }
}

// console.log(dict);

const distanceToCenter: number = Math.floor(Math.sqrt(Object.keys(dict)
    .map(Number)
    .length) / 2
);

function findCenter(){
    let current = Number(Object.keys(dict).find(k => dict[Number(k)].length === 2));

    let visited = new Set<Number>();
    for(let i = 0; i < distanceToCenter; i++){
        visited.add(current);
        
        const free = dict[current].filter(n => !visited.has(n));

        const [a, b] = free;
        visited.add(a);
        visited.add(b);

        const diagonal = dict[a].find(n => dict[b].includes(n) && n !== current);
        if(diagonal === undefined) {
            console.log(`Kein diagonaler Nachbar gefunden bei Schritt ${i}, current=${current}`);
            break;
        }

        current = diagonal;
    }
    return current;
};

console.log(findCenter());


// Funktionen

function writeValues(key: number, links: number[]){
    if(!dict[key]) dict[key] = [];
    dict[key].push(...links);
}

function addLinkToValue(key: number, link: number){
    if(!dict[key]) dict[key] = [];
    dict[key].push(link);
}

// nützlich: 
// dict[177].length;