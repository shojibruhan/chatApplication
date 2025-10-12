const express = require("express");
const { getUsers } = require("../controller/usersController");
const decorateHtmlResponse = require("../middlewares/common/decorateHtmlResponse");
const router = express.Router();

// log in page
router.get("/", decorateHtmlResponse("User"), getUsers);

module.exports = router;
