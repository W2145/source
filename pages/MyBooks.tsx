import { useState, useEffect } from 'react';
import '../styles/MyBooks.css'

interface Book {
    id: number
    title: string
    author: string
    borrowedBy: string;
}

export default function MyBooks(){
    const [borrowedBooks, setBorrowedBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState <boolean>(true);

    const userEmail = localStorage.getItem('userEmail')|| 'student@westminster.ac.uk';
    
    useEffect(() =>
    {
        fetch ('/books.json')
            .then((response) => response.json())
            .then((data: Book[]) => {
                const userBooks = data.filter((book) => book.borrowedBy === userEmail);

                if (userBooks.length === 0) {
                    setBorrowedBooks(userBooks);
                } else {
                    setBorrowedBooks(data.slice(0, 2));
                }

                setLoading(false);
            })

            .catch ((error) =>{
                console.error('Error fetching/loading books', error);
                setLoading(false);
            });
        
    }, [userEmail]);

    function handleReturnBook(bookId: number) {
        const confirmReturn = window.confirm('Are you sure youre returning this book?');
        
        if (confirmReturn == true) {
            const updatedList = borrowedBooks.filter((book) => book.id !== bookId);
            setBorrowedBooks(updatedList);
        }
    }
    
     if (loading === true) {
        return <div className="loading-text"> Loading my books..</div>
     }

        return (
            <div className = "my-books-page">
                < h2> Borrowed Books</h2>
                <p className = "Welcome-sub"> Logged in as : <strong>{userEmail}</strong> </p>

                {borrowedBooks.length === 0?(
                    <p className = "empty-text">You have no borrowed books so far. </p>

                ):(
                    <div className = "books-grid">
                        {borrowedBooks.map((book) => (
                            <div key= {book.id} className ="book-card">
                                <h3>{book.title}</h3>
                                <p>By {book.author}</p>

                                <button onClick={() => handleReturnBook(book.id)} className = "return-btn">
                                    Return this book

                                </button>

                    </div>
                ))}
            </div>
        )}
        </div>
  );
}