import { isUtf8 } from "node:buffer";
import { read, readFileSync } from "node:fs";

export function readNumbers(path: string): number[] {
  return readFileSync(path, "utf8")
    .trim()
    .split(/\r?\n/)
    .map(Number);
}

export function readChars(path: string): string[] {
  return readFileSync(path, "utf8")
    .trim()
    .split("")
}

export function readMap(path: string): string[][]{
  const map: string[][] = [];
  let zeilen = readFileSync(path, "utf8")
    .trim()
    .split(/\r?\n/);

  for(let zeile of zeilen){
    let abfolge = zeile.split("");
    map.push(abfolge);
  }
  
    return map;
}

export function readLines(path: string): string[] {
  return readFileSync(path, "utf8")
    .trim()
    .split(/\r?\n/)
}

export function readLinesAsOneLine(path: string): string[] {
  return readFileSync(path, "utf8")
    .trim()
    .replace(/\r?\n/g, "")
    .split("")
}
 
export function readWords(path: string): string[] {
  return readFileSync(path, "utf8")
    .trim()
    .split(" ")
}

export function readDataSplit(path: string, splitChar: string):string[]{
  return readFileSync(path, "utf8")
    .trim()
    .split(splitChar)
}