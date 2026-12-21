import { readMap } from "../utils.ts";

const data = readMap("inputs/inputs_2025_04.txt");

function checkNeighbourhood(xCoordinate: number, yCoordinate: number, input: string[][]): number{
    let around: number = 0;

    // Zeile darüber: existiert bei y = 0 nicht -> try/catch
    try {
        if(input[yCoordinate - 1][xCoordinate - 1] == "@") around ++;
        if(input[yCoordinate - 1][xCoordinate] == "@") around ++;
        if(input[yCoordinate - 1][xCoordinate + 1] == "@") around ++;
    } catch (error) {
    }

    // Gleiche Zeile: existiert immer, x ausserhalb liefert nur undefined
    if(input[yCoordinate]?.[xCoordinate - 1] == "@") around ++;
    if(input[yCoordinate]?.[xCoordinate + 1] == "@") around ++;

    // Zeile darunter: existiert in der letzten Zeile nicht -> try/catch
    try {
        if(input[yCoordinate + 1][xCoordinate - 1] == "@") around ++;
        if(input[yCoordinate + 1][xCoordinate] == "@") around ++;
        if(input[yCoordinate + 1][xCoordinate + 1] == "@") around ++;
    } catch (error) {
    }


    return around;

}

function countAccessibleRolls(): number{
    let sum: number = 0;

    for(let y = 0; y < data.length; y ++){
        for(let x = 0; x < data[y].length; x ++){
            if(data[y][x] == "@") {
                if(checkNeighbourhood(x, y, data) < 4) sum ++;
            };
        }
    }

    return sum;
}

function countAccessibleRollsFromInput(input: string[][]): number{
    let sum: number = 0;

    for(let y = 0; y < input.length; y ++){
        for(let x = 0; x < input[y].length; x ++){
            if(input[y][x] == "@") {
                if(checkNeighbourhood(x, y, input) < 4) sum ++;
            };
        }
    }

    return sum;
}

function removeAccessibleRolls(input: string[][]): string[][]{
    const oldData = [...input];
    let newData: string[][]  = []

    for(let y = 0; y < oldData.length; y ++){
        let temp: string[] = [];
        for(let x = 0; x < oldData[y].length; x ++){
            temp.push(oldData[y][x]);
        }
        newData.push(temp);
    }


    for(let y = 0; y < oldData.length; y ++){
        for(let x = 0; x < oldData[y].length; x ++){
            newData[y]
            if(oldData[y][x] == "@") {
                let neighbourhood: number = checkNeighbourhood(x, y, oldData);
                if(neighbourhood < 4) newData[y][x] = ".";
                else newData[y][x] = "@";
            } else if(oldData[y][x] == ".") {
                newData[y][x] = ".";
            };
        }
    }

    return newData;
}

function countAccessibleRollsWithRemoval(input: string[][]): number{
    let sum: number = 0;
    let currentMap: string[][] = [...input];
    let newMap: string[][] = [];

    while (true){
        const removable = countAccessibleRollsFromInput(currentMap);
        if (removable === 0) break;
        sum += removable;
        newMap = removeAccessibleRolls(currentMap);

        currentMap = newMap;
    }

    return sum;
}


console.log(countAccessibleRolls()); // Part 1: 1493

console.log(countAccessibleRollsWithRemoval(data)); // Part 2: 9194
