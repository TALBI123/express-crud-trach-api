const mongoose = require("mongoose");
const book_Schema = new mongoose.Schema({
  name: {
    type: String,
    require: true,
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Author",
  },
});
const Book = mongoose.model('Book',book_Schema);
module.exports = Book;