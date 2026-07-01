const express = require("express");
const router = express.Router();
const passport = require("passport");
const wrapAsync = require("../utils/wrapAsync");
const Listing = require("../models/listing");
const ExpressError = require("../utils/ExpressError");
const methodOverride = require("method-override");
const { isLoggedIn, isOwner, validateListing } = require("../middleware");
const multer = require("multer");
const {storage,cloudinary}= require("../cloudConfig");
const upload = multer({ storage });

const listingController = require("../controllers/listing");
//acccess listings page

router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single('listing[image]'),validateListing,
    wrapAsync(listingController.postNewListing),
  );

router.get("/new", isLoggedIn, listingController.newListing);

router.get("/edit/:id", isLoggedIn, wrapAsync(listingController.edit));


router.get("/search", wrapAsync(listingController.searchListings));
//delete listing
router.delete(
  "/:id/delete",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.delete),
);

router
  .route("/:id")
  .get(wrapAsync(listingController.show))
  .put(
    isLoggedIn,
    isOwner,upload.single('listing[image]'),
    validateListing,
    wrapAsync(listingController.update),
  );

module.exports = router;
