const express = require("express");
const { getInbox } = require("../controller/inboxController");
const decorateHtmlResponse = require("../middlewares/common/decorateHtmlResponse");
const { checkLogin } = require("../middlewares/common/checkLogin");
const router = express.Router();

// log in page
router.get("/", decorateHtmlResponse("inbox"), checkLogin, getInbox);

module.exports = router;
