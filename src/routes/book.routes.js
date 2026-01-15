const express = require('express');
const { createBook, getBooks, getBookById, updateBookById, deleteBook }  = require("../controllers/book.controller");


const router = express.Router();

router.post("/books", createBook);
router.get("/books", getBooks);
router.get("/books/:id", getBookById);
router.put("/books/:id", updateBookById);
router.delete("/books/:id", deleteBook);


module.exports = router;


























