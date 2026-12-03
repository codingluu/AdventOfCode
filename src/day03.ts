import { readMap } from "./utils.ts";

const forrest = readMap("./inputs/inputs03.txt");
// const forrest = readMap("./inputs/inputs03_demo.txt"); // Demo Forrest sollte 5 geben

let sum = 0;

console.log(forrest);

for(let y = 0; y < forrest.length; y++){
    for(let x = 0; x < forrest[y].length; x++){
        if(forrest[y][x] == "#"){
            isSquare(x, y);
        }
    }
}

function isSquare(x: number, y: number): void{
    for(let x2 = x + 1; x2 < forrest[y].length; x2++){
        if(forrest[y][x2] == "#"){
            let seitenL = x2 - x;
            if ((y + seitenL) < forrest.length){
                if(forrest[y+seitenL][x] == "#" && forrest[y+seitenL][x2] == "#"){
                    sum++;
                }
            }
        }
    }
}

console.log(sum);