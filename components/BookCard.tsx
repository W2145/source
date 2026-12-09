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

    const userEmail =  localStorage.getItem ('userEmail') || 'student@uni.ac.uk';

    const saved = localStorage.getItem ('borrowedBooks');
    const borrowedList: Book[] = saved ? JSON.parse(saved): [];

    const alreadyBorrowed =  borrowedList.some((item) => item.id === book.id);

    if(alreadyBorrowed) {
      alert('This book is already in the My books list');
      return
    }

    const updatedBook = {
      ...book,
      isAvailable: false,
      borrowedBy: userEmail
    };

    const updatedList = [...borrowedList, updatedBook];
    localStorage.setItem('borrowedBooks', JSON.stringify(updatedList))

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