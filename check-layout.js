const fs = require("fs");

const file = require.resolve("backoffice/config/limits.json");

module.exports = function checkLimits() {
  // the limits file is empty
  if (fs.readFileSync(file, "utf8") !== "{}") throw new Error("limits changed");
};
