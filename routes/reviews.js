const express = require("express");
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../utils/wrapAsync");

const ExpressError = require("../utils/ExpressError");
const methodOverride = require("method-override");
const { truncateSync } = require("node:fs");


const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware");

const ReviewController = require("../controllers/reviews");

router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(ReviewController.newReview),
);

//delete review

router.delete(
  "/:review_id",
  isLoggedIn,
  isReviewAuthor,
  wrapAsync(ReviewController.deleteReview),
);

module.exports = router;
