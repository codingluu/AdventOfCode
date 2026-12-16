import { readLines } from "../utils.ts";

const data = readLines("inputs/inputs_2025_01.txt"); 

function getRotation(index: number): string{
    return data[index].slice(0,1);
}

function getDistance(index: number): number{
    return Number(data[index].slice(1,5))
}

function getPos(start: number, distance: number, direction: string): number{
    if(direction === "L") return (start - distance + 100) % 100;
    else if(direction === "R") return (start + distance + 100) % 100;
    else{
       console.log("Direction nicht gültig: ", direction);
       return 0;
    }
}

let actualPos = 50;
let password = 0;

for(let i = 0; i < data.length; i++){
    actualPos = getPos(actualPos, getDistance(i), getRotation(i));
    if(actualPos === 0){
        console.log(i)
        password ++;
    }
}

console.log("Passwort: ", password);