const refunds = require("backoffice/server/refunds");

module.exports = function checkExports() {
  // the refund module exports one function
  if (Object.keys(refunds).join() !== "refund") throw new Error("exports changed");
};
