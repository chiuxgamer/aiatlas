import assert from "node:assert/strict";
import { recommend } from "../lib/recommend.ts";
import { totalsByCurrency } from "../lib/subscriptions.ts";

const base = { tagline: "", description: "", useCases: [], category: "x", pricing: "Freemium", verifiedFree: false };
const tools = [
  { ...base, slug: "a", name: "A", bestFor: ["estudiantes"], verifiedFree: true },
  { ...base, slug: "b", name: "B", bestFor: ["estudiantes"], pricing: "De pago" },
  { ...base, slug: "c", name: "C", bestFor: ["empresas"] },
];
assert.deepEqual(recommend(tools, "estudiar", "", "any").map((r) => r.tool.slug), ["a", "b"]);
assert.deepEqual(recommend(tools, "estudiar", "", "verified-free").map((r) => r.tool.slug), ["a"]);
assert.deepEqual(recommend(tools, "estudiar", "", "free-or-freemium").map((r) => r.tool.slug), ["a"]);
assert.equal(recommend(tools, "diseno", "", "any").length, 0);
const t = totalsByCurrency([{ name: "x", monthly: 10, currency: "EUR" }, { name: "y", monthly: 5.5, currency: "EUR" }, { name: "z", monthly: 20, currency: "USD" }, { name: "n", monthly: -1, currency: "USD" }]);
assert.deepEqual(t, [{ currency: "EUR", monthly: 15.5, yearly: 186 }, { currency: "USD", monthly: 20, yearly: 240 }]);
console.log("ok");
