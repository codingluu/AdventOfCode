import { readChars } from "../utils.ts";

const program = readChars("./inputs/inputs02.txt");
const colors = "roygbv";
const order = ["r", "v", "b", "g", "y", "o"];

const counted = new Map<string, number>();

for(const color of program){
    counted.set(color, (counted.get(color) ?? 0) + 1);
}

let position = 0;
let sum = 0;

function indexOfColor(color: string): number{
    return colors.indexOf(color);
}

function progress(from: number, to: number): number{
    return (to - from + 5) % 6 + 1;
}

for(let color of order){
    let c = counted.get(color) ?? 0;
    if(c == 0){
        continue;
    }

    let ziel = indexOfColor(color);
    sum += progress(position, ziel);
    sum += (c - 1) * 6;
    position = ziel;
}

console.log(sum); // 6391