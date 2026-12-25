const fs = require("fs");
const path = require("path");

const root = path.dirname(require.resolve("backoffice/package.json"));

// The storefront ships with a copy of the back office layout. Stop when the two differ.
const EXPECTED = { ".": ["package.json"], "server": ["index.js"], "config": ["index.json"] };

module.exports = function checkLayout() {
  for (const dir of Object.keys(EXPECTED)) {
    const found = fs.readdirSync(path.join(root, dir)).sort();
    if (JSON.stringify(found) !== JSON.stringify(EXPECTED[dir])) {
      throw new Error("back office layout changed: " + dir);
    }
  }
};
