import { readMap } from "../utils.ts";

// const data: string[][] = readMap("inputs/inputs09.txt"); 
const data: string[][] = readMap("inputs/inputs09_demo.txt"); 

// function partRepairBoard(data: string[][]): string[][]{
//     const newMap: string[][]= [];
//     for(let y = 0; y < data.length; y++){
//         for(let x = 0; x < data[y].length; x++){
//             const current = data[y][x];
//             if(current != "."){
//                 continue;
//             }
            
//             const left = data[y][x - 1];
//             const right = data[y][x + 1];
//             const above = data[y - 1][x];
//             const below = data[y + 1][x];
            
//             // F (wenn in oben linker Ecke, wenn oben und links traces die herumführen)
//             if((x == 0 && y == 0) || ){
//                 newMap[x][y] = "F";
//             }

//             //|| (x == 0 && y == data[y].length - 1 ) || (x == data[y][x].length - 1 && y == 0 ) || (x == data[y][x].length - 1 && y == data[y].length - 1)

//             if(left == "F" && above){};
//         }
//     }
// }

type Dirs = [number, number, number, number]; // [oben, rechts, unten, links]


const S: Record<string, Dirs> = {
  "7": [0, 0, 1, 1],
  "|": [1, 0, 1, 0],
  "F": [0, 1, 1, 0],
  "-": [0, 1, 0, 1],
  "L": [1, 1, 0, 0],
  "J": [1, 0, 0, 1],
};



function fitCheck(char1: string, char2: string, pos: string):boolean{
    const from: number[] = S[char1];
    const to: number[] = S[char2]

    switch(pos){
        case "o":
            return from[0] == to[2];

        case "u":
            return from[2] == to[0];

        case "r":
            return from[1] == to[3];

        case "l":
            return from[3] == to[1];
    }

    console.log("ungültige Eingabe: ", char1, " ", char2, " ", pos );
    return false;
}

