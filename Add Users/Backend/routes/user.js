const route = require("express").Router();
const bcrypt = require("bcryptjs");
const { User, validateUser } = require("../models/DbSchema");
//Get Users
route.get("/users", async (req, res) => {
  const page = +req.query.page || 1;
  const limit = +req.query.limit || 4;
  const skip = (page - 1) * limit;
  const allUsers = await User.find();
  const len = allUsers.length;
  const lastPage = Math.floor(len / limit) + +(len % limit != 0);
  console.log(+(len % limit != 0), len, lastPage);
  const user = await User.find().sort({ id: -1 }).skip(skip).limit(limit);
  if (user.length != 0) res.status(200).json({ page, lastPage, data: user });
  else res.status(404).json({ message: "This Page are not found" });
});
route.get("/users/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.findById(id);
    res.status(200).json(user);
  } catch (error) {
    res.status(404).json({ message: "This User Are Not Found" });
  }
});
//ADD a User
//methode POST http://localhost:2000/api/v1/users
route.post("/users", async (req, res) => {
  const { error } = validateUser(req.body);
  if (error) return res.status(401).json({ message: error.details[0].message });
  let user = await User.findOne({ email: req.body.email });
  if (user)
    return res.status(402).json({ message: "This user has already found" });
  const arr = await User.find();
  user = new User({
    id: arr.length + 1,
    email: req.body.email,
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    country: req.body.country,
    gender: req.body.gender,
  });
  const result = await user.save();
  res.status(200).json(result);
});
/**
 * @desc
 * @method PUT
 * @url http://localhost:2000/api/v1/users
 */
route.put("/users/:id", async (req, res) => {
  const { id } = req.params;
  try {
    console.log(req.body);
    const { error } = validateUser(req.body);
    if (error)
      return req.status(401).json({ message: error.details[0].message });
    let user = await User.findByIdAndUpdate(id, {
      $set: req.body,
      new: true,
    });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (err) {
    res.status(400).json(err);
  }
});
/**
 * @desc
 * @method DELETE
 * @url http://localhost:2000/api/v1/users
 */
route.delete(async (req, res) => {
  const {id} = req.params;
  console.log(id);
});
module.exports = route;