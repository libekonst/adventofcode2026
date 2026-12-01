import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { pipe } from "../utils/pipe.ts";

const input = await readFile(join(import.meta.dirname, "input.txt"), "utf8");

export function solve() {
  console.log("puzzle 1 solution");

  const parsedIDs = pipe(input, parseInput, countOccurrences);

  const solution1 = pipe(parsedIDs, findMostCommon, analyzeIDs);
  const solution2 = pipe(parsedIDs, findLeastCommon, analyzeIDs);

  console.log("solution 1:", solution1);
  console.log("solution 2:", solution2);
}

function parseInput(input: string): string[] {
  return input.split("\n");
}

function countOccurrences(IDs: string[]) {
  const count = new Map<string, number>();

  for (const id of IDs) {
    count.set(id, (count.get(id) ?? 0) + 1);
  }

  return count;
}

function findMostCommon(count: Map<string, number>) {
  return Array.from(count)
    .toSorted((a, b) => b[1] - a[1])
    .slice(0, CRATES_OF_INTEREST_COUNT)
    .map(pair => pair[0]);
}

function findLeastCommon(count: Map<string, number>) {
  return Array.from(count)
    .toSorted((a, b) => a[1] - b[1])
    .slice(0, CRATES_OF_INTEREST_COUNT)
    .map(pair => pair[0]);
}

function analyzeIDs(ids: string[]) {
  console.log(ids);
  return ids.reduce((acc, id) => Number.parseInt(id) * acc, 1);
}

const CRATES_OF_INTEREST_COUNT = 3;

// 1. Break down input to array
// 2. Create a Map that holds ID - occurences
// 3. Iterate over the list to populate the Map
// 4. Sort the Map, get the top 3.
