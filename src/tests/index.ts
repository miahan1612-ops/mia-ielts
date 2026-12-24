import type { TestDef } from "./types";
import { test20261218 } from "./2026-12-18-listening-verbs";
import { test20261219 } from "./2026-12-19-grammar";

/** Newest first. Add each new test here. */
export const TESTS: TestDef[] = [test20261219, test20261218];

export const questionCount = (t: TestDef) => t.parts.reduce((n, p) => n + p.questions.length, 0);
