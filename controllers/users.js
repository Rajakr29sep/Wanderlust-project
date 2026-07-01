const User = require("../models/users");

module.exports.signup = (req, res) => {
  res.render("users/signUp");
}

module.exports.userRegister = async (req, res) => {
    try {
      let { username, password, email } = req.body;
      const newUser = new User({ username, email });
      const registeredUser = await User.register(newUser, password);
      // console.log(registeredUser);
      req.login(registeredUser, (err) => {
        if (err) {
          return next(err);
        }
        req.flash("success", "Welcome to Wanderlust!");
        res.redirect("/listings");
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect("/signUp");
    }
  }
  ;

  module.exports.login =  async (req, res) => {
    let redirectUrl = res.locals.redirectUrl || "/listings";
    req.flash("success", "Welcome Back to WanderLust! You are logged In");
    res.redirect(redirectUrl);
  }

  module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "You are logged out!");
    res.redirect("/listings");
  }) 
};