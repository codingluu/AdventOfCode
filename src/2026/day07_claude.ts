import { readLines } from "./utils.ts";

// Aufruf: node src/day07_claude.ts [input] [target]
const input = process.argv[2] ?? "inputs/inputs07.txt";
const target = process.argv[3] ?? "X";

type Vec = [number, number];

type Ins =
    | { type: "at"; name: string; pos: Vec }
    | { type: "from"; name: string; base: string; d: Vec }
    | { type: "between"; name: string; a: string; b: string };

// ---------------------------------------------------------------------------
// 1. Parsen
// ---------------------------------------------------------------------------
function parse(line: string): Ins {
    let m = line.match(/^(\w+) is at (-?\d+),(-?\d+)$/);
    if (m) return { type: "at", name: m[1], pos: [+m[2], +m[3]] };

    m = line.match(/^(\w+) is ([+-]\d+),([+-]\d+) from (\w+)$/);
    if (m) return { type: "from", name: m[1], base: m[4], d: [+m[2], +m[3]] };

    m = line.match(/^(\w+) is between (\w+) and (\w+)$/);
    if (m) return { type: "between", name: m[1], a: m[2], b: m[3] };

    throw new Error(`Unbekannte Zeile: ${line}`);
}

const instructions = readLines(input).map(parse);

// ---------------------------------------------------------------------------
// 2. "from"-Ketten zusammenfassen: Union-Find mit Versatz
//    Jeder Punkt n gehört zu einer Gruppe mit Wurzel r:  pos(n) = pos(r) + offset(n)
//    Dadurch bleibt pro Gruppe nur EINE Unbekannte übrig (die Position der Wurzel).
// ---------------------------------------------------------------------------
const parent = new Map<string, string>();
const offset = new Map<string, Vec>();   // Versatz relativ zum parent

function find(n: string): string {
    if (!parent.has(n)) { parent.set(n, n); offset.set(n, [0, 0]); }
    const p = parent.get(n)!;
    if (p === n) return n;

    const root = find(p);                // Pfadkompression: offset(n) relativ zur Wurzel umrechnen
    const op = offset.get(p)!;
    const on = offset.get(n)!;
    offset.set(n, [on[0] + op[0], on[1] + op[1]]);
    parent.set(n, root);
    return root;
}

for (const ins of instructions) {
    if (ins.type !== "from") continue;
    // name = base + d
    const rn = find(ins.name), rb = find(ins.base);
    const on = offset.get(ins.name)!, ob = offset.get(ins.base)!;
    if (rn === rb) continue;             // schon in derselben Gruppe (redundante Anweisung)
    // Wurzel von name an Wurzel von base hängen:
    // pos(rn) = pos(name) - on = pos(base) + d - on = pos(rb) + ob + d - on
    parent.set(rn, rb);
    offset.set(rn, [ob[0] + ins.d[0] - on[0], ob[1] + ins.d[1] - on[1]]);
}
for (const ins of instructions) {        // auch Punkte ohne "from" registrieren
    find(ins.name);
    if (ins.type === "between") { find(ins.a); find(ins.b); }
}

// ---------------------------------------------------------------------------
// 3. Absolute Positionen der Gruppen ("at" legt eine Gruppe fest)
// ---------------------------------------------------------------------------
const rootPos = new Map<string, Vec>();

for (const ins of instructions) {
    if (ins.type !== "at") continue;
    const r = find(ins.name), o = offset.get(ins.name)!;
    if (!rootPos.has(r)) rootPos.set(r, [ins.pos[0] - o[0], ins.pos[1] - o[1]]);
}

function posOf(n: string): Vec | undefined {
    const r = find(n), base = rootPos.get(r);
    if (!base) return undefined;
    const o = offset.get(n)!;
    return [base[0] + o[0], base[1] + o[1]];
}

// ---------------------------------------------------------------------------
// 4. "between" als lineare Gleichung über die Gruppen-Wurzeln:
//    2·pos(name) - pos(a) - pos(b) = 0
//    → Σ k·pos(root)  =  -(Σ k·offset + bekannte Anteile)
// ---------------------------------------------------------------------------
type Equation = { coef: Map<string, number>; rhs: Vec };

function toEquation(ins: Extract<Ins, { type: "between" }>): Equation {
    const coef = new Map<string, number>();
    const rhs: Vec = [0, 0];
    for (const [n, k] of [[ins.name, 2], [ins.a, -1], [ins.b, -1]] as const) {
        const r = find(n), o = offset.get(n)!;
        rhs[0] -= k * o[0];
        rhs[1] -= k * o[1];
        const known = rootPos.get(r);
        if (known) { rhs[0] -= k * known[0]; rhs[1] -= k * known[1]; }
        else coef.set(r, (coef.get(r) ?? 0) + k);
    }
    for (const [r, k] of coef) if (k === 0) coef.delete(r);
    return { coef, rhs };
}

const betweens = instructions.filter((i): i is Extract<Ins, { type: "between" }> => i.type === "between");

// 4a. Schnellweg: Gleichungen mit genau einer unbekannten Gruppe direkt lösen,
//     so lange, bis sich nichts mehr ändert (entspricht der BFS aus day07.ts).
let changed = true;
while (changed) {
    changed = false;
    for (const ins of betweens) {
        const { coef, rhs } = toEquation(ins);
        if (coef.size !== 1) continue;
        const [[r, k]] = coef;
        rootPos.set(r, [rhs[0] / k, rhs[1] / k]);
        changed = true;
    }
}

// 4b. Rest: Gleichungssystem mit mehreren Unbekannten → Gauß-Elimination
if (!posOf(target)) {
    const equations = betweens.map(toEquation).filter(e => e.coef.size > 0);
    const unknowns = [...new Set(equations.flatMap(e => [...e.coef.keys()]))];
    const col = new Map(unknowns.map((r, i) => [r, i]));

    // Zeilen: [Koeffizienten..., rhsX, rhsY]
    const rows = equations.map(e => {
        const row = new Array<number>(unknowns.length + 2).fill(0);
        for (const [r, k] of e.coef) row[col.get(r)!] = k;
        row[unknowns.length] = e.rhs[0];
        row[unknowns.length + 1] = e.rhs[1];
        return row;
    });

    const EPS = 1e-9;
    const pivotRowOfCol = new Map<number, number>();
    let rank = 0;
    for (let c = 0; c < unknowns.length && rank < rows.length; c++) {
        // Zeile mit dem betragsmäßig größten Eintrag als Pivot (numerisch stabil)
        let best = -1;
        for (let r = rank; r < rows.length; r++) {
            if (Math.abs(rows[r][c]) > EPS && (best < 0 || Math.abs(rows[r][c]) > Math.abs(rows[best][c]))) best = r;
        }
        if (best < 0) continue;
        [rows[rank], rows[best]] = [rows[best], rows[rank]];

        const pivot = rows[rank][c];
        for (let j = c; j < rows[rank].length; j++) rows[rank][j] /= pivot;

        for (let r = 0; r < rows.length; r++) {
            if (r === rank || Math.abs(rows[r][c]) < EPS) continue;
            const f = rows[r][c];
            for (let j = c; j < rows[r].length; j++) rows[r][j] -= f * rows[rank][j];
        }
        pivotRowOfCol.set(c, rank);
        rank++;
    }

    // Nur Rundungsrauschen entfernen (z.B. 17482.999999 → 17483).
    // Nicht auf ganze Zahlen runden: manche Punkte liegen wirklich auf .5 (Mitte zwischen zwei Punkten).
    const snap = (v: number) => Math.round(v * 2) / 2;

    // Eine Unbekannte ist eindeutig bestimmt, wenn ihre Pivot-Zeile keine freien Variablen mehr enthält
    for (const [c, r] of pivotRowOfCol) {
        const row = rows[r];
        const determined = row.slice(0, unknowns.length).every((v, j) => j === c || Math.abs(v) < EPS);
        if (determined) {
            rootPos.set(unknowns[c], [snap(row[unknowns.length]), snap(row[unknowns.length + 1])]);
        }
    }
}

// ---------------------------------------------------------------------------
// 5. Kontrolle: Lösung muss ALLE Anweisungen erfüllen, deren Punkte bekannt sind
// ---------------------------------------------------------------------------
let violations = 0;
for (const ins of instructions) {
    const p = posOf(ins.name);
    if (!p) continue;
    if (ins.type === "at" && (p[0] !== ins.pos[0] || p[1] !== ins.pos[1])) violations++;
    if (ins.type === "between") {
        const a = posOf(ins.a), b = posOf(ins.b);
        if (a && b && (2 * p[0] !== a[0] + b[0] || 2 * p[1] !== a[1] + b[1])) violations++;
    }
}

const result = posOf(target);
console.log(`Verletzte Anweisungen: ${violations}`);
console.log(`SHOVEL: ${posOf("SHOVEL")?.join(",")}`);
console.log(`${target}: ${result ? result.join(",") : "nicht eindeutig bestimmbar"}`);
