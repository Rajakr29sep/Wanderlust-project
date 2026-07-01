const Listing = require("./models/listing");
const Review = require("./models/review");
const ExpressError = require("./utils/ExpressError");
const { listingSchema, reviewSchema } = require("./schema");

module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
     if (req.method === "GET") {
            req.session.redirectUrl = req.originalUrl;
        }
    req.flash("error", "You must be login for this operation!");
    return res.redirect("/login");
  }
  next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};

module.exports.isOwner = async (req, res, next) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if (
    !(res.locals.currUser && listing.owner._id.equals(res.locals.currUser._id))
  ) {
    req.flash("error", "You don't have permission for this operation!");
    return res.redirect(`/listings/${id}`);
  }
  next();
};
module.exports.validateListing = (req, res, next) => {
  // console.log(req.body);
  const { error } = listingSchema.validate(req.body);
  if (error) {
    let errorMessage = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errorMessage);
  } else {
    next();
  }
};

module.exports.validateReview = (req, res, next) => {
  const { error } = reviewSchema.validate(req.body);
  if (error) {
    let errorMessage = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errorMessage);
  } else {
    next();
  }
};

module.exports.isReviewAuthor = async (req, res, next) => {
  const { id, review_id } = req.params;
  // console.log("review_id:", review_id);

  const review = await Review.findById(review_id);

  // console.log("review:", review);

  if (!review.author.equals(res.locals.currUser._id)) {
    // console.log("Not author");
    req.flash("error", "You don't have permission for this operation!");
    return res.redirect(`/listings/${id}`);
  }

  // console.log("Author verified");
  next();
};
