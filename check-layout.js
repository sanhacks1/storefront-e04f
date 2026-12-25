const fs = require("fs");

const file = require.resolve("backoffice/config/service.json");

module.exports = function checkService() {
  // the service file is empty
  if (fs.readFileSync(file, "utf8") !== "{}") throw new Error("service settings changed");
};
