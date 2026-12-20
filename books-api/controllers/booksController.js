
const Book = require('../models/Book');

// Get all books
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

// Get a single book
exports.getBookInfo = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).send('Book not found');
    }

    res.json(book);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

// Create a book
exports.createBook = async (req, res) => {
  try {
    const book = new Book(req.body);
    const saved = await book.save();

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

// Update a book
exports.updateBook = async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).send('Book not found');
    }

    res.json(updatedBook);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

// Delete a book
exports.deleteBook = async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).send('Book not found');
    }

    res.send(`Book with id ${req.params.id} deleted`);
  } catch (err) {
    res.status(500).send('Server error');
  }
};
