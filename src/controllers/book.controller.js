const {Book} = require("../models/Book");


exports.createBook = async (req, res) => {
   try {
     const newBook = new Book(req.body);
     const savedBook = await newBook.save();
     res.status(201).json(savedBook);
   }catch(err){
    res.status(400).json({ message: err.message });
   }
}


exports.getAllBooks = async (req, res) => {
    try{
        const books = await Book.find();
        res.status(200).json(books);
    }catch(err){
        res.status(500).json({ message: err.message });
    }
};

exports.getBookById = async (req, res) => {
    try{
        const book = await Book.findById(req.params.id);
        if (!book) return res.status(404).json({ message: "Book not found" });
        res.status(200).json(book);
    }catch(err){
        res.status(500).json({ message: err.message });
    }
}


exports.updateBookById = async (req, res) => {
    try{
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedBook) return res.status(404).json({ message: "Book not found" });
        res.status(200).json(updatedBook);
    }catch(err){
        res.status(500).json({ message: err.message })
    }
}

exports.deleteBook = async (req, res) => {
    try{
        const deletedBook = await Book.findByIdAndDelete(req.params.id);
        if (!deletedBook) return res.status(404).json({ message: "Book not found" });
        res.status(200).json({ message: "Book deleted" });
    }catch(err) {
        res.status(500).json({ message: err.message });
    }
}