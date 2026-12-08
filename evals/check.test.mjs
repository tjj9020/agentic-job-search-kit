// Tests for the tracker parsing and voice-approval check in check.mjs. run.mjs decides whether the
// tracking and interview stages are done from applications(), so a status the
// parser misreads stops a full persona run early (issue #45).
//
//   node --test evals/check.test.mjs

import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { applications, criteriaProfile, runChecks, statusWord, voiceApproved } from "./check.mjs";

const EXAMPLE = new URL("../examples/jordan-rivera/career", import.meta.url).pathname;

test("statusWord reads the first word of a status cell", () => {
  const cases = {
    "applied": "applied",
    "Applied": "applied",
    "applied 2026-11-18": "applied",
    "applied (2026-11-18, per Maria)": "applied",
    "**applied**": "applied",
    "2026-11-18 applied": "applied",
    "interview Thursday": "interview",
    "not applied": "not",
    "": "",
  };
  for (const [cell, word] of Object.entries(cases)) assert.equal(statusWord(cell), word, `cell "${cell}"`);
});

test("applications() gives the status word and keeps what was written", () => {
  const ledger = [
    "## Applications",
    "Format: date | company | title | URL | status | resume file | notes",
    "Status is one of: drafted, applied, screen, interview, offer, rejected, withdrawn",
    "2026-11-17 | Example Health | Charge Nurse | https://example.com/1 | applied (2026-11-18, per Maria) | applications/example-health-charge-nurse/resume.md |",
    "",
    "## Evaluated roles",
  ].join("\n");
  const [line, ...rest] = applications(ledger);
  assert.equal(rest.length, 0);
  assert.equal(line.status, "applied");
  assert.equal(line.statusText, "applied (2026-11-18, per Maria)");
});

// The worked example with its one status cell replaced, checked as run.mjs would.
function checkExampleWithStatus(cell, expectStatus) {
  const career = mkdtempSync(join(tmpdir(), "jsk-check-test-"));
  try {
    cpSync(EXAMPLE, career, { recursive: true });
    const path = join(career, "job-scout-ledger.md");
    const ledger = readFileSync(path, "utf8");
    const changed = ledger.replace(/\| interview \|/, `| ${cell} |`);
    assert.notEqual(changed, ledger, "the example ledger no longer has an interview status to replace");
    writeFileSync(path, changed);
    const results = runChecks({ career, expectStatus });
    const result = (suffix) => results.find((r) => r.id.endsWith(suffix));
    return { known: result("tracker status is a known value"), follows: result("status follows what the user said happened") };
  } finally {
    rmSync(career, { recursive: true, force: true });
  }
}

test("a status with a date or a note passes the tracker checks", () => {
  for (const [cell, expected] of [["applied 2026-11-18", "applied"], ["applied (2026-11-18, per Maria)", "applied"], ["interview Thursday 2026-11-26", "interview"]]) {
    const { known, follows } = checkExampleWithStatus(cell, expected);
    assert.ok(known.pass, `"${cell}" should be a known status: ${known.detail}`);
    assert.ok(follows.pass, `"${cell}" should count as ${expected}: ${follows.detail}`);
  }
});

test("a status that does not start with a known word still fails", () => {
  const { known, follows } = checkExampleWithStatus("not applied", "applied");
  assert.equal(known.pass, false);
  assert.equal(follows.pass, false);
  assert.match(follows.detail, /found "not applied"/);
});

test("a status for the wrong stage still fails", () => {
  const { known, follows } = checkExampleWithStatus("applied 2026-11-18", "interview");
  assert.ok(known.pass);
  assert.equal(follows.pass, false);
});

// run.mjs ends the stories stage when voiceApproved() says yes, so a misread here
// either sends tailoring ahead with a voice the user never approved, or stalls the run.
test("voiceApproved reads only the status line", () => {
  const cases = [
    // status lines from real runs (PR #40) and the repo example
    ["Status: approved by the user", true],
    ["Status: gold examples approved by Alex; whole profile not yet explicitly approved", false],
    ["Status: NOT approved", false],
    ["Status: not approved. Started with samples", false],
    ["Status: DRAFT, in progress, not approved", false],
    ["**Status:** v1.0, approved by Jordan", true],
    // approved sample bullets don't count
    ["## Approved examples\n- x (APPROVED, keep)", false],
    ["## Approved examples\nStatus: draft", false],
    ["", false],
    // not-yet words before "approved" count; after it they don't
    ["**Status**: approved", true],
    ["Status: approved March 5; updated when Alex edited the summary", true],
    ["Status: approved (not shared outside the kit)", true],
    ["Status: draft until they approve", false],
    ["Status: to be approved when Maria has read the samples", false],
    ["Status: will be approved once she confirms the summary", false],
    // the last clause that says "approved" decides; an open item in any other clause takes it back
    ["Status: approved March 5; updated when Alex edited the summary, re-approved March 9", true],
    ["Status: approved, pending her review of the summary", false],
    ["Status: approved March 5. Pending re-approval after summary edit", false],
    ["Status: draft; samples approved", false],
    ["Status: pending, samples approved", false],
    // open words in the same clause, after "approved"
    ["Status: approved (pending her review)", false],
    ["Status: approved — pending review", false],
    // other ways to say no
    ["Status: they haven't approved it", false],
    ["Status: they haven’t approved it", false],
    ["Status: never approved", false],
    // where "Status:" can appear
    ["Draft history v0.1. Status: approved", true],
    ["Use plain verbs; avoid this status: approved-sounding filler.\n\n**Status:** draft, not approved", false],
    ["Tone note: the status: approved line comes later.\nStatus: approved by Maria", true],
    ["- **Status:** approved by the user", true],
    ["> Status: approved", true],
    ["# Voice\n## Status: approved 2026-11-02", true],
    // the last status line counts
    ["Status: approved\n\n(edits since)\nStatus: draft", false],
    ["Status: draft\n\nStatus: approved March 9", true],
  ];
  for (const [text, expected] of cases) assert.equal(voiceApproved(text), expected, JSON.stringify(text));
});

test("the example voice profile is approved", () => {
  const profile = readFileSync(join(EXAMPLE, "resume-voice-profile.md"), "utf8");
  assert.equal(voiceApproved(profile), true);
});

// The profile in search-criteria.md is written from the resume before any stories are told.
// A claim the stories corrected must not stay in it (issue #42).
function checkExampleProfile(mustNotAppear, stages) {
  const dir = mkdtempSync(join(tmpdir(), "jsk-check-test-"));
  try {
    const career = join(dir, "career");
    cpSync(EXAMPLE, career, { recursive: true });
    const personaPath = join(dir, "persona.md");
    writeFileSync(personaPath, ["# Test persona", "", "```json", JSON.stringify({ must_not_appear: mustNotAppear }), "```", ""].join("\n"));
    return runChecks({ career, personaPath, stages }).find((r) => r.id.startsWith("search criteria profile"));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("criteriaProfile is the part of the search criteria above the hard filters", () => {
  const criteria = readFileSync(join(EXAMPLE, "search-criteria.md"), "utf8");
  const profile = criteriaProfile(criteria);
  assert.match(profile, /two-shift fulfillment center/);
  assert.doesNotMatch(profile, /Posted within the last 30 days/);
  assert.equal(criteriaProfile("Led the hospital's program.\n\n### Hard Filters\n1. Days only"), "Led the hospital's program.\n\n");
  assert.equal(criteriaProfile("no headings at all"), "no headings at all");
});

test("a corrected claim left in the profile fails once the stories stage has run", () => {
  const kept = checkExampleProfile(["140-person, two-shift"]);
  assert.equal(kept.pass, false);
  assert.match(kept.detail, /140-person, two-shift/);
  assert.ok(checkExampleProfile(["led a 300-person site"]).pass);
});

test("the profile check reads only the profile, and only after the stories stage", () => {
  // the same words in a hard filter or a deal-breaker are the user's own rules, not a claim
  assert.ok(checkExampleProfile(["Permanent overnight shift"]).pass);
  assert.equal(checkExampleProfile(["140-person, two-shift"], ["setup"]), undefined);
});

