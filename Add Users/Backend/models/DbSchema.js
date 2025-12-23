const mongoose = require("mongoose");
const joi = require("joi");
// User Schema
const UserSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true },
    email: {
      type: String,
      required: true,
      trim: true,
      min: 6,
      max: 50,
      unique: true,
    },
    firstName: {
      type: String,
      required: true,
      trim: true,
      min: 3,
      max: 30,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
      min: 3,
    },
    country: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);
const User = mongoose.model("User", UserSchema);
//Validate User inputs
function validateUser(obj) {
  const user = joi.object({
    email: joi.string().trim().min(6).max(50).required().email(),
    firstName: joi.string().trim().min(3).required(),
    lastName: joi.string().trim().min(3).required(),
    country: joi.string().required(),
    gender: joi.string().required(),
  });
  return user.validate(obj);
}
module.exports = {
  User,
  validateUser,
};
