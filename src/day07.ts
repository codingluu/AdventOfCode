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

function solveTarget(
    target: string,
    known: Map<string, number[]>,
    dependents: Map<string, Instruction[]>
): number[] | undefined {
    if(known.has(target)) return known.get(target);

    for (const ins of dependents.get(target) ?? []){
        const rolle = ins.name === target ? "name" : "from";

        const result = compute(ins, known);
        if (result && result.name === target) {
            console.log(`Gefunden über ${rolle}: ${ins.name} ${ins.type} ${ins.from.join(", ")}`);
            return result.pos;
        }

        const fehlend = [ins.name, ... ins.from].filter(n => !known.has(n));
        console.log(`[${rolle}] ${ins.name} ${ins.type} ${ins.from.join(" & ")}  → unbekannt: ${fehlend.join(", ")}`);
    }
    return undefined
}

function bfsPos(target: string): number[] | undefined{
    const known = new Map<string, number[]>();
    const queue:string[] = [];

    for (const [name, list] of instr){
        for (const ins of list){
            if (ins.type === "at" && !known.has(name)) {
                known.set(name, [ins.dx, ins.dy]);
                queue.push(name);
            }
        }
    }

    const dependents = new Map<string, Instruction[]>();

    for(const list of instr.values()) {
        for (const ins of list){
            for (const f of [ins.name, ...ins.from]) {
                if (!dependents.has(f)) dependents.set(f, []);
                dependents.get(f)!.push(ins);
            }
        }
    }

    while(queue.length > 0) {
        const current = queue.shift()!;

        if (current === target) return known.get(target);
        
        for (const ins of dependents.get(current) ?? []) {
            const result = compute(ins, known);
            if (result) {
                known.set(result.name, result.pos);
                queue.push(result.name);
                console.log(result.name);
            }
        }
    }
    // console.log(known)
    return known.get(target);
}

const known = new Map<string, number[]>();   // Cache: Name → bereits berechnete [x, y]

function findPos(point: string, visiting = new Set<string>()): number[] | undefined {
    // schon berechnet → direkt zurückgeben
    if (known.has(point)) return known.get(point);

    // point wird gerade schon berechnet → Kreis, dieser Weg führt nirgends hin
    if (visiting.has(point)) return undefined;

    const list = instr.get(point);
    if (list === undefined) return undefined;   // Ort ist nirgends definiert

    visiting.add(point);

    // alle Anweisungen für diesen Ort der Reihe nach probieren
    for (const i of list) {
        let result: number[] | undefined;

        if (i.type === "at") {
            result = [i.dx, i.dy];
        }
        else if (i.type === "from") {
            const p = findPos(i.from[0], visiting);
            if (p) result = [p[0] + i.dx, p[1] + i.dy];
        }
        else if (i.type === "between") {
            const p1 = findPos(i.from[0], visiting);
            const p2 = findPos(i.from[1], visiting);
            if (p1 && p2) result = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
        }

        if (result) {
            visiting.delete(point);
            known.set(point, result);
            return result;
        }
        // sonst: diese Anweisung hat nicht geklappt → nächste probieren
    }

    visiting.delete(point);
    return undefined;   // keine einzige Anweisung ließ sich auflösen
}

function compute(ins: Instruction, known: Map<string, number[]>): {name: string, pos: number[]} | undefined {
    if (ins.type === "from") {
        const name = known.get(ins.name);
        const base = known.get(ins.from[0]);

        if (base && !name) return { name: ins.name, pos: [base[0] + ins.dx, base[1] + ins.dy] };
        if (name && !base) return { name: ins.from[0], pos: [name[0] - ins.dx, name[1] - ins.dy] };
    }

    if(ins.type === "between") {
        const mid = known.get(ins.name);
        const a = known.get(ins.from[0]);
        const b = known.get(ins.from[1]);


        // Formel: mid = (a + b) / 2   →   a = 2·mid - b   und   b = 2·mid - a
        if(a && b && !mid) return { name: ins.name, pos: [(a[0] + b[0]) / 2,(a[1] + b[1]) / 2]};
        if(b && mid && !a) return { name: ins.from[0], pos: [2 * mid[0] - b[0], 2 * mid[1] - b[1]]}
        if(a && mid && !b) return { name: ins.from[1], pos: [2 * mid[0] - a[0], 2 * mid[1] - a[1]]}
    }

    return undefined;
}

// console.log(findShovel()); // 18916, 12073
console.log(solveTarget("X")); // 
