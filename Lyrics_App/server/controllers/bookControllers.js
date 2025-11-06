// need access to all book resluts from DB here

// @desc get all books
// @route GET /books
 export const getBooks = (req, res, next)=>{
    const limit = parseInt(req.query.limit);
    if(!isNaN(limit) && limit>0){
        return res.status(200).json(books.slice(0,limit));
    }
    res.status(200).send("list of books");
}

// @desc get single book infomration 
// @route GET /books/:id
export const getSingleBook = (req, res, next)=>{
    const id= parseInt(req.params.id);
    const book= books.filter((book)=> book.id === id);
    if(!book){
        return res
        .status(404)
        .json({message:`A book with the id of ${id} does not exist`});
    }
        res.status(200).send(book);    
}

// @desc create new book 
// @route POST /books/
export const createBook = (req, res, next)=>{
    const newBook = {
        id: books.length+1,
        title: req.query.title,
        musicDirector: req.query.musicDirector,
        artist: req.query.artist,
        language: req.query.language,
        genre: req.query.genre
    }
    if(newBook.title && newBook.musicDirector&& newBook.artist && newBook.language){
        const requiredFields=[];
        for (const key in newBook){
            if(newBook[key]="" && key != "genre"){
                requiredFields.push(key);
            }
        }
        if(requiredFields.length>0){
            const error= new Error(`Fill all the required fields ${requiredFields.join(", ")}`);
            error.status= 400;
            return next(error);
        }
    }
    books.push(newBook)
    res.status(201); 
}

// @desc update a existing book
// @route PUT /books/:id
export const updateBook = (req, res, next)=>{
    const id= parseInt(req.params.id);
    const book = books.find((book)=> book.id===id);
    if(!book){
        const error= new Error(`A book with the id of ${id} does not exist`);
        error.status= 404;
        return next(error);
    }
    book.title= req.body.title;
    book.musicDirector= req.body.musicDirector;
    book.artist= req.body.artist;
    book.language= req.body.language;
    book.genre= req.body.genr;
    res.status(200);
}

// @desc delete book from DB
// @route /books/:id
export const deleteBook= (req, res, next)=>{
    const id= parseInt(req.params.id);
    const book = books.find((book)=> book.id===id);
    if(!book){
        const error= new Error(`A book with the id of ${id} does not exist`)
        error.status=404;
        return next(error);
    }
    books.pop(id)
    res.status(200);
}