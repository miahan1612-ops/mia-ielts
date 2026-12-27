import type { Topic } from "./types";
import { sentenceStructure, tenses, passive, relativeClauses, wordForms } from "./topics-1";
import { linking, articles, subjunctive, agreement } from "./topics-2";

/** Display order of the "Ngữ pháp" section. */
export const TOPICS: Topic[] = [sentenceStructure, tenses, passive, relativeClauses, wordForms, linking, articles, subjunctive, agreement];
