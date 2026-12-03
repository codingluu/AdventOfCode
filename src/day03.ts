import { readMap } from "./utils.ts";

// const forrest = readMap("./inputs/inputs03.txt");
const forrest = readMap("./inputs/inputs03_demo.txt"); // Demo Forrest sollte 5 geben
const coordinates = new Map<number, number>();

let sum = 0;

console.log(forrest);

for(let y = 0; y < forrest[x].length; y++){
    for(let x = 0; x < forrest.length; x++){
        if(forrest[x][y] == "#"){
            coordinates.set(x, y);
        }
    }
}
console.log(coordinates);