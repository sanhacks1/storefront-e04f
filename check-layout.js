const fs = require("fs");
const path = require("path");

const root = path.dirname(require.resolve("backoffice/package.json"));

module.exports = function checkLayout() {
  // the back office holds only its manifest
  if (fs.readdirSync(root).join() !== "package.json") throw new Error("layout changed");
};
