const authorModel = require("../models/authorModel");

function parseId(req, res) {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid author id" });
    return null;
  }
  return id;
}

async function dbTest(req, res) {
  try {
    const total = await authorModel.countAuthors();
    res.json({ connected: true, authors: total });
  } catch (err) {
    res.status(500).json({ connected: false, error: err.message });
  }
}

async function getAllAuthors(req, res) {
  try {
    res.status(200).json(await authorModel.getAllAuthors());
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
}

async function getAuthorById(req, res) {
  const id = parseId(req, res);
  if (id === null) return;
  try {
    const author = await authorModel.getAuthorById(id);
    if (author === null) return res.status(404).json({ error: "Not found" });
    res.status(200).json(author);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
}

async function createAuthor(req, res) {
  const { id, name } = req.body || {};
  if (!id || !name)
    return res.status(400).json({ error: "id and name are required" });
  try {
    res.status(201).json(await authorModel.createAuthor(id, name));
  } catch (err) {
    console.error(err);
    if (err.number === 2627)
      return res.status(409).json({ error: "Author ID already exists" });
    res.status(500).json({ error: "Database error" });
  }
}

async function updateAuthor(req, res) {
  const id = parseId(req, res);
  if (id === null) return;
  const name = (req.body || {}).name;
  if (!name) return res.status(400).json({ error: "name is required" });
  try {
    const author = await authorModel.updateAuthor(id, name);
    if (author === null) return res.status(404).json({ error: "Not found" });
    res.status(200).json(author);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
}

async function deleteAuthor(req, res) {
  const id = parseId(req, res);
  if (id === null) return;
  try {
    const deleted = await authorModel.deleteAuthor(id);
    if (deleted === false) return res.status(404).json({ error: "Not found" });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
}

async function getBooksByAuthor(req, res) {
  const authorId = parseInt(req.params.authorId);
  if (isNaN(authorId))
    return res.status(400).json({ error: "Invalid author id" });
  try {
    res.status(200).json(await authorModel.getBooksByAuthor(authorId));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
}

module.exports = {
  dbTest,
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor,
  getBooksByAuthor,
};
