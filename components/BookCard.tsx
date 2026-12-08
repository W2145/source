import { useNavigate } from "react-router-dom";
import type { Book } from "../types/book";
import '../styles/BookCard.css'







interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {

  const navigate = useNavigate();


  function BorrowClick () {
    const userToken = localStorage.getItem('token')

    if (userToken === null) {
      alert ('Please log in first before borrowing a book.');
      navigate('/login')
      return;
    }

    alert ('You Borrowed' + book.title);


  }






  return (
    <div className="book-card"> 
      <img src={book.coverImage} alt={book.title} className="book-image" />

      <div className="book-title">Title: {book.title}</div>
      <p className="book-description">Category: {book.category}</p>
      <div className="book-author">Author: {book.author}</div>
      <p>Published year: {book.publishedYear}</p>
      <p>Available: {book.isAvailable ? "Yes" : "No"}</p>
      <p>Borrowed by: {book.borrowedBy || "None"}</p>


      <button className="borrow-button" onClick={BorrowClick}>
         Borrow this book
      </button>
    </div>
  );
}