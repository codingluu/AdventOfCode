import { readLines } from "../utils.ts"

const data: string[] = readLines("inputs/inputs06.txt");
// const data: string[] = readLines("inputs/inputs06_demo.txt");

// regex für values \b\d+(?=-)

// regex für links (?<=[-,])\s*\K[0-9]+

const dict: Record<number, number[]> = {};

// Hauptprogram

for(const line of data) {
    const [left, right] = line.split("-");
    const value = Number(left);
    const links = right.split(",").map(s => Number(s.trim()));
    writeValues(value, links);
}

// console.log(dict);

// Grid bauen (mit Reverse Zuordnung)
for(const [valueStr, links] of Object.entries(dict)){
    const value = Number(valueStr);
    for(const link of links){
        if(!dict[link]?.includes(value)){
            addLinkToValue(link, value);
        }
    }
}

// console.log(dict);

const distanceToCenter: number = Math.floor(Math.sqrt(Object.keys(dict)
    .map(Number)
    .length) / 2
);

function findCenter(){
    let current = Number(Object.keys(dict).find(k => dict[Number(k)].length === 2));

    let visited = new Set<Number>();
    for(let i = 0; i < distanceToCenter; i++){
        visited.add(current);
        
        const free = dict[current].filter(n => !visited.has(n));

        const [a, b] = free;
        visited.add(a);
        visited.add(b);

        const diagonal = dict[a].find(n => dict[b].includes(n) && n !== current);
        if(diagonal === undefined) {
            console.log(`Kein diagonaler Nachbar gefunden bei Schritt ${i}, current=${current}`);
            break;
        }

        current = diagonal;
    }
    return current;
};

// console.log("Center is : ", findCenter()); // 987

const { grid, pos } = buildGrid();
const H = grid.length;
const W = grid[0].length;

// alle 8 Lagen: (x, y) → neue (x, y)
const orientations: { name: string; f: (x: number, y: number) => [number, number] }[] = [
    { name: "original",                f: (x, y) => [x, y] },
    { name: "links↔rechts gespiegelt", f: (x, y) => [W - 1 - x, y] },
    { name: "oben↔unten gespiegelt",   f: (x, y) => [x, H - 1 - y] },
    { name: "180° gedreht",            f: (x, y) => [W - 1 - x, H - 1 - y] },
    { name: "an Diagonale gespiegelt", f: (x, y) => [y, x] },
    { name: "90° gedreht",             f: (x, y) => [H - 1 - y, x] },
    { name: "270° gedreht",            f: (x, y) => [y, W - 1 - x] },
    { name: "an Gegendiagonale",       f: (x, y) => [H - 1 - y, W - 1 - x] },
];

const hints: [number, number, number][] = [
    // [ID, x, y]
    [1, 47, 30],
    [2, 29, 59],
    [3, 56, 35],
];

for (const { name, f } of orientations) {
    // Verschiebung aus ID 1 berechnen
    const [id1, hx1, hy1] = hints[0];
    const p1 = pos.get(id1)!;
    const [x1, y1] = f(p1.x, p1.y);
    const dx = hx1 - x1;
    const dy = hy1 - y1;

    // passen alle drei IDs mit genau dieser Verschiebung?
    const ok = hints.every(([id, hx, hy]) => {
        const p = pos.get(id)!;
        const [nx, ny] = f(p.x, p.y);
        return nx + dx === hx && ny + dy === hy;
    });

    if (ok) {
        console.log(`Treffer: ${name}, Verschiebung ${dx},${dy}`);

        // Koordinaten einer beliebigen ID in der richtigen Lage:
        const target = 2026; // ← die ID, die du brauchst
        const p = pos.get(target)!;
        const [nx, ny] = f(p.x, p.y);
        console.log(`ID ${target} liegt bei ${nx + dx},${ny + dy}`);
    }
}


// Funktionen

function writeValues(key: number, links: number[]){
    if(!dict[key]) dict[key] = [];
    dict[key].push(...links);
}

function addLinkToValue(key: number, link: number){
    if(!dict[key]) dict[key] = [];
    dict[key].push(link);
}

type Pos = { x: number; y: number };

function buildGrid(): { grid: number[][]; pos: Map<number, Pos> } {
    const grid: number[][] = [];             // grid[y][x] → value
    const pos = new Map<number, Pos>();      // value → {x, y}

    // Hilfsfunktion: value an Position (x, y) setzen
    function place(value: number, x: number, y: number) {
        if (!grid[y]) grid[y] = [];
        grid[y][x] = value;
        pos.set(value, { x, y });
    }

    // --- Zeile 0: von einer Ecke dem Rand entlang bis zur nächsten Ecke ---
    const corners = Object.keys(dict)
        .map(Number)
        .filter(k => dict[k].length === 2);   // z.B. [12, 177, 530, 998]

    const corner = corners[3];                // die zweite Ecke

    place(corner, 0, 0);

    let current = corner;
    let x = 0;
    while (true) {
        // nächster Randnode: noch nicht platziert und höchstens 3 Nachbarn
        const next = dict[current].find(n => !pos.has(n) && dict[n].length <= 3);
        if (next === undefined) break;

        x++;
        place(next, x, 0);
        current = next;

        // an der nächsten Ecke angekommen → Zeile 0 fertig
        if (dict[next].length === 2) break;
    }

    // --- weitere Zeilen: der einzige unplatzierte Nachbar ist der Node darunter ---
    const total = Object.keys(dict).length;
    let y = 0;
    while (pos.size < total) {
        const row = grid[y];
        for (let i = 0; i < row.length; i++) {
            const below = dict[row[i]].find(n => !pos.has(n));
            if (below === undefined) {
                console.log(`Kein Node unter (${i}, ${y}) gefunden, value=${row[i]}`);
                return { grid, pos };
            }
            place(below, i, y + 1);
        }
        y++;
    }

    return { grid, pos };
}

// nützlich: 
// dict[177].length;