import type { Book } from "../types/book";
import '../styles/BookCard.css'







interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {


  function BorrowClick () {
    alert ('You Borrowed: ' + book.title )
  }






  return (
    <div className="book-card"> 
      <img src={book.coverImage} alt={book.title} className="book-image" />

      <h1 className="book-title">Title: {book.title}</h1>
      <p className="book-description">Category: {book.category}</p>
      <h2 className="book-author">Author: {book.author}</h2>
      <p>Published year: {book.publishedYear}</p>
      <p>Available?: {book.isAvailable ? "Yes" : "No"}</p>
      <p>Borrowed by: {book.borrowedBy || "None"}</p>

      <button className="borrow-button" onClick={BorrowClick}>
        <p> Borrow this book</p>
      </button>
    </div>
  );
}