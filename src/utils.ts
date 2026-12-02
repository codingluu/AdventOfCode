import { readFileSync } from "node:fs";

export function readNumbers(path: string): number[] {
  return readFileSync(path, "utf8")
    .trim()
    .split(/\r?\n/)
    .map(Number);
}