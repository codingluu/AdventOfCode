import { readLines } from "./utils.ts";

// const data = readLines("inputs/inputs07_demo.txt");
const data = readLines("inputs/inputs07.txt");

type Instruction = {
    name: string,
    type: string,
    dx: number,
    dy: number,
    from: string[]
}

// Regex
const X = /[+-]?\d+(?=,)/;
const Y = /(?<=,)[+-]?\d+/;
const AROUND_AND = /\w+(?= and)|(?<=and )\w+/g;
const FROM = /(?<=from )\w+/;

const instr = new Map<string, Instruction[]>();

function buildInstructions(array: string[]){
    for(const line of data){
        if(line.includes("at")) addInstr(line.replace(/ .*/, ""), {name: line.replace(/ .*/, ""), type: "at", dx: Number(line.match(X)), dy: Number(line.match(Y)), from: []});
        else if(line.includes("between")) addInstr(line.replace(/ .*/, ""), {name: line.replace(/ .*/, ""), type: "between", dx: 0, dy: 0, from: line.match(AROUND_AND) ?? []});
        else if(line.includes("from")) addInstr(line.replace(/ .*/, ""), {name: line.replace(/ .*/, ""), type: "from", dx: Number(line.match(X)), dy: Number(line.match(Y)), from: [String(line.match(FROM))]});
        else console.log("Faulty Instructions!");
    }
}

function addInstr(name: string, ins: Instruction){
    if(!instr.has((name))) instr.set(name, []);
    instr.get(name)!.push(ins);
}

buildInstructions(data);

function findShovel():number[]{
    return findPos("SHOVEL");
}

function findX(): number[]{
    return findPos("X")
}

function findPos(point: string): number[]{
    let i = instr.get(point);
    if(i === undefined){
        let j = [...instr].find(([name, ins]) => ins.from[0] === point);
        if(j !== undefined){
            return [findPos(j[1].name)[0] - j[1].dx, findPos(j[1].name)[1] - j[1].dy];
        } else console.log("Kein Eintrag der ", point, " zum Ziel hat");
    } 
    else if(i.type == "at") return [i.dx, i.dy];
    else if(i.type == "from") return [findPos(i.from[0])[0] + i.dx, findPos(i.from[0])[1] + i.dy];
    else if(i.type == "between") return [(findPos(i.from[0])[0]+findPos(i.from[1])[0])/2, (findPos(i.from[0])[1]+findPos(i.from[1])[1])/2];
    return[];
}

// console.log(findShovel()); // 18916, 12073
console.log(findX());