//joi Server Side Scheama validation

const Joi = require("joi");
const ListingSchema = Joi.object({
  Listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    image: Joi.string().required().allow("", null),
    price: Joi.number().required().min(0),
    location: Joi.string().required(),
    country: Joi.string().required(),
  }),
});

module.exports = { ListingSchema };
