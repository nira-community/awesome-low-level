import assert from "node:assert/strict";
import test from "node:test";
import { copyCode } from "../www/scripts/code-copy.js";

const sample = 'int main(void) {\n    printf("a & b");\n}\n';

function fakeDocument(copySucceeds) {
  const calls = [];
  const field = {
    style: {},
    focus: () => calls.push("focus field"),
    select: () => calls.push("select"),
    remove: () => calls.push("remove"),
  };
  const doc = {
    activeElement: { focus: () => calls.push("restore focus") },
    createElement(tag) {
      assert.equal(tag, "textarea");
      return field;
    },
    body: { append: (element) => assert.equal(element, field) },
    execCommand(command) {
      calls.push(command);
      assert.equal(field.value, sample);
      return copySucceeds;
    },
  };
  return { doc, calls };
}

test("copies code without changing indentation, symbols, or newlines", async () => {
  let copied;
  await copyCode(sample, { writeText: async (text) => { copied = text; } }, null);
  assert.equal(copied, sample);
});

test("falls back to a temporary field when the Clipboard API fails", async () => {
  const { doc, calls } = fakeDocument(true);
  await copyCode(sample, { writeText: async () => { throw new Error("denied"); } }, doc);
  assert.deepEqual(calls, ["focus field", "select", "copy", "remove", "restore focus"]);
});

test("reports failure and cleans up the temporary field if copying is unavailable", async () => {
  const { doc, calls } = fakeDocument(false);
  await assert.rejects(copyCode(sample, null, doc), /Could not copy code/);
  assert.deepEqual(calls, ["focus field", "select", "copy", "remove", "restore focus"]);
});
