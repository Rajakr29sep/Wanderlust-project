const joi = require("joi");

const listingSchema = joi.object({
  listing: joi
    .object({
      title: joi.string().required(),
      description: joi.string().required(),
      image: joi.object({
        // filename: joi.string().default("listingimage"),
        // url: joi.string().url().default(
        //     "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop"
        // ),
        url: joi
          .string()
          .default(
            "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop",
          )
          .allow("", null),
      }),
      price: joi.number().required(),
      country: joi.string().required(),
      location: joi.string().required(),
    })
    .required(),
});

const reviewSchema = joi.object({
  review: joi
    .object({
      rating: joi.number().required().min(1).max(5),
      comment: joi.string().required(),
    })
    .required(),
});

module.exports = { listingSchema, reviewSchema };