import express from "express";
import {getBooks, getSingleBook, createBook, updateBook, deleteBook} from "../controllers/bookControllers.js";
const router = express.Router();

//GET all books and with limit parameter
router.get('/', getBooks)

//GET book with matching ID
router.get('/:id', getSingleBook);

//POST create a new book
router.post("/", createBook);

//UPDATE updating a book name
router.put("/:id", updateBook);

//DELETE deleting a book
router.delete("/:id", deleteBook);


export default router;