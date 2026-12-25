const fs = require("fs");
const path = require("path");

const server = path.join(path.dirname(require.resolve("backoffice/package.json")), "server");

module.exports = function checkLayout() {
  // the server folder of the back office holds exactly one file
  if (fs.readdirSync(server).join() !== "index.js") throw new Error("layout changed");
};
