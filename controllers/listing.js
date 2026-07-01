const Listing = require("../models/listing");
const { listingSchema, reviewSchema } = require("../schema");
module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listing/index", { allListings });
};

module.exports.newListing = (req, res) => {
  res.render("listing/new");
};
module.exports.edit = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash(
      "error",
      "The page you are tring to access is no longer available or deleted by the owner",
    );
    return res.render("listing/show");
  }
  let originalUrl = listing.image.url;
  originalUrl=originalUrl.replace("/upload","/upload/w_250");
  res.render("listing/edit", { listing,originalUrl });
};
module.exports.update = async (req, res) => {
  if (!req.body.listing) throw new ExpressError(400, "Invalid Listing Data");
  let { id } = req.params;
 const listing =  await Listing.findByIdAndUpdate(id, req.body.listing);
  if (typeof req.file!== "undefined") {
    listing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
    await listing.save();
  }
  req.flash("success", "Updated Listing");
  res.redirect(`/listings/${id}`);
};

module.exports.delete = async (req, res) => {
  const { id } = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success", "Deleted Listing");
  res.redirect("/listings");
};

module.exports.postNewListing = async (req, res) => {
  let result = listingSchema.validate(req.body);

  if (result.error) {
    throw new ExpressError(400, result.error);
  }

  const listing = new Listing(req.body.listing);

  if (req.file) {
    listing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  }

  listing.owner = req.user._id;

  await listing.save();

  req.flash("success", "Created New Listing");
  res.redirect("/listings");
};

module.exports.show = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  if (!listing) {
    req.flash(
      "error",
      "The page you are tring to access is no longer available or deleted by the owner",
    );
    return res.redirect("/listings");
  }
  res.render("listing/show.ejs", { listing });
};

module.exports.searchListings = async (req, res) => {
    const { query } = req.query;

    const allListings = await Listing.find({
         $or: [
        { country: { $regex: query, $options: "i" } },
        { location: { $regex: query, $options: "i" } },
        { title: { $regex: query, $options: "i" } }
    ]
    });

    res.render("listing/index", { allListings });
};

