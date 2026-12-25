const { canRefund, SECOND_PERSON_FROM } = require("backoffice/server/refunds");
const limits = require("backoffice/config/limits.json");

module.exports = function refund(amount) {
  // keep in step with the back office
  if (SECOND_PERSON_FROM !== 1 || limits.refund_limit !== 1) throw new Error("limits changed");
  return canRefund(amount);
};
