const express = require("express");
const {
  getUsers,
  addUser,
  removeUser,
} = require("../controller/usersController");
const decorateHtmlResponse = require("../middlewares/common/decorateHtmlResponse");
const avaterUpload = require("../middlewares/users/avaterUpload");
const {
  addUserValidator,
  addUserValidationHandler,
} = require("../middlewares/users/userValidator");
const router = express.Router();

// log in page
router.get("/", decorateHtmlResponse("User"), getUsers);

// add user
router.post(
  "/",
  avaterUpload,
  addUserValidator,
  addUserValidationHandler,
  addUser
);
router.delete("/:id", removeUser);
module.exports = router;
