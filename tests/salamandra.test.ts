import { test } from "node:test";
import { strictEqual, deepStrictEqual } from "node:assert";
import { corporateBags, brandContact } from "../src/lib/salamandra";

test("corporate ecological bags start at 100 units", () => {
  strictEqual(corporateBags.minimumUnits, 100);
});
test("WhatsApp uses the supplied Ecuador number", () => {
  strictEqual(brandContact.whatsapp, "https://wa.me/593987970263");
});
test("both supplied contact phone numbers are retained", () => {
  deepStrictEqual(brandContact.phones, ["0987970263", "0998135903"]);
});