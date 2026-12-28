import assert from "node:assert/strict";
import { test } from "node:test";
import { isNewWaitlistSignup } from "./waitlist";

test("a new signup gets a confirmation email", () => {
  assert.equal(isNewWaitlistSignup({ meta: { changes: 1 } }), true);
});

test("an address already on the list is not emailed again", () => {
  assert.equal(isNewWaitlistSignup({ meta: { changes: 0 } }), false);
});

test("no email is sent when the database does not report what changed", () => {
  assert.equal(isNewWaitlistSignup(undefined), false);
  assert.equal(isNewWaitlistSignup({}), false);
  assert.equal(isNewWaitlistSignup({ meta: {} }), false);
});
