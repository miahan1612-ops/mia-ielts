import type { TestDef } from "./types";
import { test20261218 } from "./2026-12-18-listening-verbs";
import { test20261219 } from "./2026-12-19-grammar";
import { test20261225 } from "./2026-12-25-writing-task1";
import { test20261227 } from "./2026-12-27-grammar-2";
import { test20261231Speaking } from "./2026-12-31-speaking-focus";
import { test20261231Writing2 } from "./2026-12-31-writing-task2";

/** Newest first. Add each new test here. */
export const TESTS: TestDef[] = [test20261231Writing2, test20261231Speaking, test20261227, test20261225, test20261219, test20261218];

export const questionCount = (t: TestDef) => t.parts.reduce((n, p) => n + p.questions.length, 0);
