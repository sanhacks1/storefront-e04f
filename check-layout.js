const backoffice = require("backoffice");

// open the refund screen of the back office
module.exports = function openRefunds(user) {
  return backoffice.openRefundScreen(user);
};
