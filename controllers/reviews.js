const { listingSchema, reviewSchema } = require("../schema");
const Review = require("../models/review");
const Listing = require("../models/listing");
module.exports.newReview = async (req, res) => {
    const { id } = req.params;

    const review = new Review(req.body.review);
    const listing = await Listing.findById(id);
    review.author = req.user._id;
    listing.reviews.push(review);
    // console.log(review);
    await review.save();
    await listing.save();

    // console.log("New review added");
    // console.log(review);
    req.flash("success", "Review Added successfully");
    res.redirect(`/listings/${id}`);
  }

  module.exports.deleteReview = async (req, res) => {
      let {id,review_id}=req.params;
        await Listing.findByIdAndUpdate(id,{$pull:{reviews:review_id}});
      await Review.findByIdAndDelete(review_id);
      req.flash("success","Review Deleted successfully");
      res.redirect(`/listings/${id}`);
    };