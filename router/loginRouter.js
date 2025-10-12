const express = require("express");
const { getLogIn } = require("../controller/loginController");
const decorateHtmlResponse = require("../middlewares/common/decorateHtmlResponse");
const router = express.Router();

// log in page
router.get("/", decorateHtmlResponse("Login"), getLogIn);

module.exports = router;
