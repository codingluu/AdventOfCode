import { readMap } from "../utils.ts";

const forrest = readMap("./inputs/inputs03.txt");
// const forrest = readMap("./inputs/inputs03_demo.txt"); // Demo Forrest sollte 6 geben

let sum = 0;
let diagSum = 0;

// console.log(forrest);

for(let y = 0; y < forrest.length; y++){
    for(let x = 0; x < forrest[y].length; x++){
        if(forrest[y][x] == "#"){
            isSquare(x, y);
            isDiagSquare(x, y);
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

function isDiagSquare(x: number, y: number): void{
    for(let y2 = y + 1; y2 < forrest.length; y2++){
        for (let x2 = x + 1; x2 < forrest[y2].length; x2++){
            if(forrest[y2][x2] == "#"){
                let shiftY = y2 - y;
                let shiftX = x2 - x;
                try {
                    if(forrest[y+shiftX][x-shiftY] == "#" && forrest[y2+shiftX][x2-shiftY] == "#"){
                        diagSum++
                    }
                } catch (error) {
                }
            }
        }
    } 
}

console.log("Quadrate: ", sum); // 374
console.log("Quadrate inkl Diagonale: ", sum + diagSum); // 1920