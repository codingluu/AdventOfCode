import { readNumbers } from "./utils.ts";

const data = readNumbers("inputs/input1.txt");
const counted = new Map<number, number>();

for(const zahl of data){
    const before = counted.get(zahl) ?? 0;
    counted.set(zahl, before + 1);
}

const topThree =  Array.from(counted).sort((a, b) =>  b[1] - a[1]).slice(0,3)

let produkt = 1;

for(const paar of topThree){
    produkt *= paar[0];
}

console.log(produkt);



// console.log(countNumbers(4, data));