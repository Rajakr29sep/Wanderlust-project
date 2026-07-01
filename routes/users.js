const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const router = express.Router();

const passport = require("passport");
const { register } = require("node:module");
const { saveRedirectUrl } = require("../middleware");
const userController = require("../controllers/users");
router
  .route("/signup")
  .get(userController.signup)
  .post(wrapAsync(userController.userRegister));

router
  .route("/login")
  .get((req, res) => {
    res.render("users/login");
  })
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.login,
  );

router.get("/logout", userController.logout);

module.exports = router;
