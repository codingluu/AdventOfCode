import { readChars } from "../utils.ts";

const program = readChars("./inputs/inputs02.txt");

const colors = "roygbv";

function indexOfColor(color: string): number{
    return colors.indexOf(color);
}

function progress(from: number, to: number): number{
    return (to - from + 5) % 6 + 1;
}

let positon = 0;
let sum = 0;

for(let i = 0; i < program.length; i++){
    sum += progress(positon, indexOfColor(program[i]));
    positon = indexOfColor(program[i]);
}

console.log(sum); // 3880