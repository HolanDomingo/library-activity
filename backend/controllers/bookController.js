import Book from "../models/bookModel.js";

export const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: "Error fetching books" });
  }
};

export const addBook = async (req, res) => {
  const { title, author, category } = req.body;

  try {
    const book = new Book({ title, author, category });
    await book.save();
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ message: "Error adding book" });
  }
};
