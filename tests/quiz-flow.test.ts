import { test } from "node:test";
import { deepStrictEqual, strictEqual } from "node:assert";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../src/quiz-page.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
if (!script) throw new Error("Quiz script missing");
const context = { document: { getElementById: () => ({}) }, quiz: {} as any };
runInNewContext(script.replace(/render\(\);\s*\}\)\(\);\s*$/, "quiz = { STEPS, QUESTION_STEPS, state, bodyOptions, catLabel, BODY_F }; })();"), context);

test("quiz starts with skin and retains the eight requested questions in order", () => {
  deepStrictEqual(Array.from(context.quiz.QUESTION_STEPS), ["piel", "ojos", "cabello", "cuerpo", "edad", "zodiaco", "objetivo", "presupuesto"]);
  strictEqual(context.quiz.STEPS[1], "piel");
  strictEqual(context.quiz.QUESTION_STEPS.length, 8);
});

test("body options and category names stay feminine regardless of a stale gender answer", () => {
  context.quiz.state.answers.genero = { id: "hombre" };
  strictEqual(context.quiz.bodyOptions(), context.quiz.BODY_F);
  strictEqual(context.quiz.catLabel("magnetismo"), "Sensualidad");
  strictEqual(context.quiz.catLabel("delicadeza"), "Delicadeza");
});