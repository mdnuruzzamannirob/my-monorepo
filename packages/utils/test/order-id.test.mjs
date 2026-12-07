import assert from "node:assert/strict";
import test from "node:test";

import { formatOrderId } from "../dist/index.js";

test("formats an order ID correctly", () => {
  assert.equal(formatOrderId(123), "ECOM-00000123");
});
