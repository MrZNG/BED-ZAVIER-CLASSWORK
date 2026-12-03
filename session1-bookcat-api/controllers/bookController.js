const bookModel = require("../models/bookModel");

async function getAllBooks(req, res) {
  try {
    const books = await bookModel.getAllBooks(req.query.title);
    res.status(200).json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
}

async function getBookByIsbn(req, res) {
  try {
    const book = await bookModel.getBookByIsbn(req.params.isbn);
    if (book === null) return res.status(404).json({ error: "Not found" });
    res.status(200).json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
}

async function createBook(req, res) {
  const { isbn, title, yearPublish, publisherId, bookCat, authorId } =
    req.body || {};
  if (!isbn || !title || !yearPublish || !publisherId || !authorId) {
    return res.status(400).json({
      error: "isbn, title, yearPublish, publisherId and authorId are required",
    });
  }
  try {
    const book = await bookModel.createBook({
      isbn,
      title,
      yearPublish,
      publisherId,
      bookCat: bookCat === undefined ? null : bookCat,
      authorId,
    });
    res.status(201).json(book);
  } catch (err) {
    console.error(err);
    if (err.number === 2627)
      return res.status(409).json({ error: "ISBN already exists" });
    res.status(500).json({ error: "Database error" });
  }
}

async function updateBook(req, res) {
  const { title, yearPublish } = req.body || {};
  if (!title || !yearPublish) {
    return res.status(400).json({ error: "title and yearPublish are required" });
  }
  try {
    const updated = await bookModel.updateBook(req.params.isbn, title, yearPublish);
    if (updated === false) return res.status(404).json({ error: "Book not found" });
    res.status(200).json({ isbn: req.params.isbn, title, yearPublish });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
}

module.exports = { getAllBooks, getBookByIsbn, createBook, updateBook };
