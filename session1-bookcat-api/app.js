const express = require("express");
const bookController = require("./controllers/bookController");
const bookCopyController = require("./controllers/bookCopyController");
const authorController = require("./controllers/authorController");
const publisherController = require("./controllers/publisherController");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to the Book Category API");
});

app.get("/categories", (req, res) => {
  res.json([
    { id: 1, name: "Fiction" },
    { id: 2, name: "Non-Fiction" },
    { id: 3, name: "Biography" },
  ]);
});

app.get("/about", (req, res) => {
  res.send("Hi, I'm Zavier and I love coding.");
});

app.get("/db-test", authorController.dbTest);

app.get("/publishers", publisherController.getAllPublishers);
app.get("/publishers/:id", publisherController.getPublisherById);
app.post("/publishers", publisherController.createPublisher);

app.get("/books", bookController.getAllBooks);
app.get("/books/:isbn", bookController.getBookByIsbn);
app.post("/books", bookController.createBook);
app.put("/books/:isbn", bookController.updateBook);
app.post("/books-with-author", bookController.createBook);

app.post("/books/:isbn/copies", bookCopyController.createCopy);
app.get("/books/:isbn/copies/:copyNo", bookCopyController.getCopy);
app.put("/books/:isbn/copies/:copyNo", bookCopyController.updateRate);
app.delete("/books/:isbn/copies/:copyNo", bookCopyController.deleteCopy);
app.put("/books/:isbn/copies/:copyNo/rent", bookCopyController.rentCopy);
app.put("/books/:isbn/copies/:copyNo/return", bookCopyController.returnCopy);

app.get("/authors", authorController.getAllAuthors);
app.get("/authors/:id", authorController.getAuthorById);
app.post("/authors", authorController.createAuthor);
app.put("/authors/:id", authorController.updateAuthor);
app.delete("/authors/:id", authorController.deleteAuthor);
app.get("/authors/:authorId/books", authorController.getBooksByAuthor);

app.listen(3000, () => {
  console.log("Listening on port 3000");
});
