const sql = require("mssql");
const dbConfig = require("../dbConfig");

async function getAllBooks(title) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    let query =
      "SELECT ISBN, Title, YearPublish, PublisherID, BookCat FROM Book";
    if (title) {
      request.input("title", sql.VarChar(200), title);
      query += " WHERE Title LIKE '%' + @title + '%'";
    }
    const result = await request.query(query);
    return result.recordset;
  } finally {
    if (connection) await connection.close();
  }
}

async function getBookByIsbn(isbn) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const result = await connection
      .request()
      .input("isbn", sql.Char(10), isbn)
      .query(
        "SELECT ISBN, Title, YearPublish, PublisherID, BookCat FROM Book WHERE ISBN = @isbn"
      );
    return result.recordset[0] || null;
  } finally {
    if (connection) await connection.close();
  }
}

async function createBook(book) {
  let connection;
  let transaction;
  try {
    connection = await sql.connect(dbConfig);
    transaction = new sql.Transaction(connection);
    await transaction.begin();

    const bookResult = await transaction
      .request()
      .input("isbn", sql.Char(10), book.isbn)
      .input("title", sql.VarChar(200), book.title)
      .input("yearPublish", sql.Char(4), book.yearPublish)
      .input("publisherId", sql.SmallInt, book.publisherId)
      .input("bookCat", sql.Char(2), book.bookCat)
      .query(
        "INSERT INTO Book (ISBN, Title, YearPublish, PublisherID, BookCat) OUTPUT INSERTED.* VALUES (@isbn, @title, @yearPublish, @publisherId, @bookCat)"
      );

    await transaction
      .request()
      .input("isbn", sql.Char(10), book.isbn)
      .input("authorId", sql.SmallInt, book.authorId)
      .query("INSERT INTO BookAuthor (ISBN, AuthorID) VALUES (@isbn, @authorId)");

    await transaction.commit();
    return bookResult.recordset[0];
  } catch (err) {
    if (transaction) {
      try {
        await transaction.rollback();
      } catch (rollbackErr) {
        console.error(rollbackErr);
      }
    }
    throw err;
  } finally {
    if (connection) await connection.close();
  }
}

async function updateBook(isbn, title, yearPublish) {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const result = await connection
      .request()
      .input("isbn", sql.Char(10), isbn)
      .input("title", sql.VarChar(200), title)
      .input("yearPublish", sql.Char(4), yearPublish)
      .query(
        "UPDATE Book SET Title = @title, YearPublish = @yearPublish WHERE ISBN = @isbn"
      );
    return result.rowsAffected[0] > 0;
  } finally {
    if (connection) await connection.close();
  }
}

module.exports = { getAllBooks, getBookByIsbn, createBook, updateBook };
