import BookCard from "./BookCard"
import { useEffect, useState } from "react"
import { getAllBooks } from "../services/books"

/*
//loads book when component is loaded
export default function BookList(){
  const [books, setBooks] = useState([])
    useEffect(() => {
      console.log("this code will run when component is loaded...")
      async function loadAllBooks() {
        try {
          const allBooks = await getAllBooks()
          console.log("Books Fetched:", allBooks)
          setBooks(allBooks)
        }
        catch(err) {
          alert(err.message)
        }
      }
      loadAllBooks()
    }, [ ])
    return <div>
        <h2>Book List</h2>
        { books.map(b => <BookCard key={b.id} id={b.id} title={b.name} author={b.author} category={b.subject} price={b.price} />) }
    </div>
}
    */

// Load Books on Button Click
export default function BookList() {
    const [books, setBooks] = useState([])
    const handleLoadBooksClick = async (e) => {
      try {
        const allBooks = await getAllBooks()
        console.log("Books Fetched:", allBooks)
        setBooks(allBooks)
      }
      catch(err) {
        alert(err.message)
      }
    }
    return <div>
        <h2>Book List</h2>
        <button className="btn btn-primary" onClick={handleLoadBooksClick}>Load Books</button>
        { books.map(b => <BookCard key={b.id} id={b.id} title={b.name} author={b.author} category={b.subject} price={b.price} />) }
    </div>
}