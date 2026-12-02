# Advent of Code

Lösungen zu Advent-of-Code-Aufgaben in TypeScript.

## Voraussetzungen

- Node.js 22.18 oder neuer, für die direkte Ausführung von TypeScript
- npm

## Einrichtung

```bash
npm install
```

## Lösung ausführen

Im Stammverzeichnis des Repos:

```bash
npm run solve -- src/day01.ts
```

Die Lösung liest `inputs/input1.txt` ein. Die Datei enthält eine Zahl pro Zeile. `day01.ts` zählt, wie oft jede Zahl vorkommt, und gibt die Produkte der drei am häufigsten beziehungsweise am seltensten vorkommenden Zahlen aus.

## TypeScript prüfen

```bash
npm run typecheck
```

## Projektstruktur

```text
inputs/
  input1.txt
src/
  day01.ts
  utils.ts
```

`utils.ts` stellt die Hilfsfunktion zum Einlesen der Zahlen bereit.