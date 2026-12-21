import { readNumbers } from "../utils.ts";

const data = readNumbers("inputs/input1.txt");
const counted = new Map<number, number>();

for(const zahl of data){
    counted.set(zahl, (counted.get(zahl) ?? 0) + 1);
}

const topThree =  Array.from(counted).sort((a, b) =>  b[1] - a[1]).slice(0,3)
const bottomThree = Array.from(counted).sort((a, b) =>  a[1] - b[1]).slice(0,3)

let topProdukt = 1;
let bottomProdukt = 1;

for(const [zahl, anzahl] of topThree){
    topProdukt *= zahl;
}

for(const [zahl, anzahl] of bottomThree){
    bottomProdukt *= zahl;
}

console.log("Meiste: ", topProdukt); // Meiste:  30132480
console.log("Wenigste: ", bottomProdukt); // Wenigste:  13971330

