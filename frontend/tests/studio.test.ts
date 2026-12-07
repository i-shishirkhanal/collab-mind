// Regression: the AI service returns `report_markdown`, and failed studio requests must say something.
import { test } from "node:test";
import assert from "node:assert/strict";
import { reportMarkdown, studioErrorMessage } from "../src/lib/studio.ts";

test("a report is read from the field the AI service actually returns", () => {
  assert.equal(reportMarkdown({ report_markdown: "# Title" }), "# Title");
});

test("a missing or malformed report is empty, not a crash", () => {
  assert.equal(reportMarkdown(null), "");
  assert.equal(reportMarkdown({}), "");
  assert.equal(reportMarkdown({ report_markdown: 5 }), "");
});

test("the server's message is shown when there is one", () => {
  assert.equal(studioErrorMessage(new Error("The AI service could not complete the request"), "fallback"),
    "The AI service could not complete the request");
});

test("internal codes are turned into plain sentences", () => {
  assert.match(studioErrorMessage(new Error("CONNECTION_FAILED"), "fallback"), /could not reach the server/i);
  assert.equal(studioErrorMessage(new Error("UNAUTHORIZED"), "fallback"), "fallback");
  assert.equal(studioErrorMessage("boom", "fallback"), "fallback");
});
