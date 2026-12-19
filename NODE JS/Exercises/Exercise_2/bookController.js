const console = require('node:console')
const Book = require('../Module/booksScheme')

exports.getBooks = async (req, res) => {
    const books = await Book.find()
    if (!books) {
        return res.status(404).send("server error occured")
    } else {
        res.json(books)
    }

}

// creating new books

exports.createBooks = async (req, res) => {

    try {
        console.log("req.body", req.body)
        const newBook = new Book(req.body)
        const saved = await newBook.save()
        if (!saved) {
            return res.status(404).send("error occured")
        } else {
            res.json(saved)
        }
    } catch (err) {
        res.status(404).send("error occured in the server nothing saved ❌")
    }
}


exports.updateBook = async (req, res) => {
    const { id } = req.params

    try {
        const updatedBook = await Book.findByIdAndUpdate(id, req.body, { new: true })
        if (!updatedBook) {
            return res.status(404).send("server error occured")
        } else {
            res.json(updatedBook)
        }
    } catch (err) {
        res.status(500).send("server is error occured ❌")
    }
}

exports.deleteBooks = async (req, res) => {
    const { id } = req.params
    try {
        const deletedBook = await Book.findByIdAndDelete (id)
        if (!deletedBook) {
            return res.status(404).send("server error occured")
        } else {
            res.json(deletedBook).send(`book is ${id} is deleted`)
        }
    } catch (err) {
        res.status(500).send("error occured in the server")
    }
}















// const books = [
// {
//     "title": "Atomic Habits",
//     "author": "James Clear",
//     "publishYear": 2018,
//     "genre": "Self-Help"
// },
// {
//     "title": "Deep Work",
//     "author": "Cal Newport",
//     "publishYear": 2016,
//     "genre": "Productivity"
// },
// {
//     "title": "The 48 Laws of Power",
//     "author": "Robert Greene",
//     "publishYear": 1998,
//     "genre": "Psychology"
// },
// {
//     "title": "Rich Dad Poor Dad",
//     "author": "Robert Kiyosaki",
//     "publishYear": 1997,
//     "genre": "Personal Finance"
// },
//     {
//         "title": "The Psychology of Money",
//         "author": "Morgan Housel",
//         "publishYear": 2020,
//         "genre": "Finance"
//     },
//     {
//         "title": "Think and Grow Rich",
//         "author": "Napoleon Hill",
//         "publishYear": 1937,
//         "genre": "Personal Development"
//     },
//     {
//         "title": "Clean Code",
//         "author": "Robert C. Martin",
//         "publishYear": 2008,
//         "genre": "Programming"
//     },
//     {
//         "title": "The Pragmatic Programmer",
//         "author": "Andrew Hunt and David Thomas",
//         "publishYear": 1999,
//         "genre": "Programming"
//     },
//     {
//         "title": "Man's Search for Meaning",
//         "author": "Viktor E. Frankl",
//         "publishYear": 1946,
//         "genre": "Psychology"
//     },
//     {
//         "title": "The 7 Habits of Highly Effective People",
//         "author": "Stephen R. Covey",
//         "publishYear": 1989,
//         "genre": "Self-Help"
//     }
// ]




