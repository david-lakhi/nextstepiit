import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";
import inquiry from "../api/inquiry.js";
test("validate, persist, deduplicate and retry failed mail", async (t) => {
  const rows = [[]],
    mail = [];
  let fail = true;
  const sheet = {
    getLastRow: () => rows.length,
    appendRow: (row) => rows.push(row),
    getRange: (r, c) => ({
      getValues: () => rows.slice(r - 1),
      getDisplayValues: () => [rows[r - 1].slice(1, 7)],
      setValue: (v) => (rows[r - 1][c - 1] = v),
      createTextFinder: (v) => ({
        matchEntireCell: () => ({
          findAll: () =>
            rows.flatMap((row, i) =>
              row[c - 1] === v ? [{ getRow: () => i + 1 }] : [],
            ),
        }),
      }),
    }),
  };
  const ctx = vm.createContext({
    PropertiesService: {
      getScriptProperties: () => ({ getProperty: () => "mock" }),
    },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    SpreadsheetApp: {
      openById: () => ({ getSheets: () => [sheet] }),
      flush() {},
    },
    MailApp: {
      sendEmail: (...args) => {
        if (fail) throw Error();
        mail.push(args);
      },
    },
    ContentService: {
      MimeType: {},
      createTextOutput: (s) => ({ setMimeType: () => JSON.parse(s) }),
    },
  });
  vm.runInContext(
    readFileSync(new URL("Code.gs", import.meta.url), "utf8"),
    ctx,
  );
  t.mock.method(globalThis, "fetch", async (_, opts) => ({
    ok: true,
    json: () => ctx.doPost({ postData: { contents: opts.body } }),
  }));
  const req = {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: {
      Name: "=test",
      Phone: "+91 90000 00000",
      Email: "test@example.org",
      Program: "Python Development",
      "Preferred learning mode": "Online Live Classes",
      "Preferred batch timing": "Weekend Batch",
    },
  };
  const res = { status: (n) => ({ end: () => n, json: () => n }) };
  process.env.INQUIRY_URL = "mock";
  process.env.INQUIRY_SECRET = "";
  assert.equal(await inquiry(req, res), 503);
  process.env.INQUIRY_SECRET = "mock";
  assert.equal(await inquiry({ ...req, body: {} }, res), 400);
  assert.equal(await inquiry(req, res), 200);
  assert.equal(await inquiry(req, res), 200);
  assert.equal(rows.length, 2);
  assert.equal(rows[1][1], "'=test");
  assert.equal(rows[1][7], "Pending");
  fail = false;
  ctx.retryNotifications();
  assert.equal(rows[1][7], "Sent");
  assert.equal(mail.length, 1);
  assert.match(mail[0][2], /Python Development/);
  const minimal = { Name: "Student", Phone: "9876543210" };
  assert.equal(await inquiry({ ...req, body: minimal }, res), 200);
  assert.equal(await inquiry({ ...req, body: { ...minimal, Email: "", Program: "" } }, res), 200);
  assert.equal(rows.length, 3);
  for (const key of ["Name", "Phone"]) {
    assert.equal(await inquiry({ ...req, body: { ...minimal, [key]: "" } }, res), 400);
  }
});
