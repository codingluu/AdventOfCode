import { readLines } from "../utils.ts";

type Range = [from: number, to: number];

const data = readLines("inputs/inputs_2025_05.txt");
const separator = data.indexOf(" "); // Leerzeile im Input enthält ein Leerzeichen

const ranges: Range[] = data.slice(0, separator).map(parseRange);
const ids: number[] = data.slice(separator + 1).map(Number);

function parseRange(line: string): Range {
    const [from, to] = line.split("-").map(Number);
    return [from, to];
}

function isFresh(id: number, ranges: Range[]): boolean {
    return ranges.some(([from, to]) => id >= from && id <= to);
}

function countFreshIds(ids: number[], ranges: Range[]): number {
    return ids.filter(id => isFresh(id, ranges)).length;
}

// Sortiert nach Start und fasst überlappende bzw. sich berührende Bereiche zusammen
function mergeRanges(ranges: Range[]): Range[] {
    const sorted = ranges.toSorted((a, b) => a[0] - b[0]);
    const merged: Range[] = [];

    for (const [from, to] of sorted) {
        const last = merged.at(-1);
        if (last && from <= last[1]) {
            last[1] = Math.max(last[1], to);
        } else {
            merged.push([from, to]);
        }
    }

    return merged;
}

function countIdsInRanges(ranges: Range[]): number {
    return mergeRanges(ranges).reduce((sum, [from, to]) => sum + to - from + 1, 0);
}

console.log(countFreshIds(ids, ranges)); // Part 1: 770
console.log(countIdsInRanges(ranges)); // Part 2: 357674099117260
