import { readLines } from "../utils.ts";

const data = readLines("inputs/inputs_2025_01.txt"); 

const startPos: number = 50;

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


function simpleMethod(): number{
    let actualPos = startPos;
    let password = 0;
    for(let i = 0; i < data.length; i++){
        actualPos = getPos(actualPos, getDistance(i), getRotation(i));
        if(actualPos === 0 ){
            password ++;
        }
    }
    return password;
}

function secondMethod(): number{
    let actualPos = startPos;
    let password = 0;

    for(let i = 0; i < data.length; i++){
        let rotation = getRotation(i);
        let distance = getDistance(i);

        if(rotation === "R"){
            for(let j = 0; j < distance; j++){
                actualPos ++;
                if (actualPos%100 === 0){
                    password ++;
                }
            }
        }

        if(rotation === "L"){
            for(let j = 0; j < distance; j++){
                actualPos --;
                if (actualPos%100 === 0){
                    password ++;
                }
            }
        }
    }


    return password;
}

console.log("Passwort mit Methode 1: ", simpleMethod()); // 1026
console.log("Passwort mit Methode 2: ", secondMethod()); // 5923
