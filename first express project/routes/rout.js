const route = require('express').Router();
const Author = require('../models/Author');
const Book = require("../models/Book");
/**
*   @desc  POST all users
*   @method POST
*/
route.get('/Author',async(req,res) => {
    const authors = await Author.find();
    res.status(200).json(authors);
});
route.get('/Author-books/:id',async (req,res) => {
    const {id} = req.params;
    const books = await Book.find({author:id});
    res.status(200).json(books);
});
route.get('/Book',async(req,res) => {
    const books = await Book.find().populate('author');
    res.status(200).json(books);
});
route.post('/Author',async (req,res) => {
    const author = new Author(req.body);
    const result = await author.save();
    res.status(200).json(result);
});
route.post('/Book',async(req,res) => {
    const book = new Book(req.body);
    const result = await book.save();
    res.status(200).json(result);
});
module.exports = route;