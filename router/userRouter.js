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
const { checkLogin } = require("../middlewares/common/checkLogin");
const router = express.Router();

// log in page
router.get("/", decorateHtmlResponse("User"), checkLogin, getUsers);

// add user
router.post(
  "/",
  checkLogin,
  avaterUpload,
  addUserValidator,
  addUserValidationHandler,
  addUser
);
router.delete("/:id", removeUser);
module.exports = router;
