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
                const jsonUserBooks = data.filter((book) => book.borrowedBy === userEmail);

                const saved = localStorage.getItem('borrowedBooks');
                const localBorrowed: Book[] = saved ? JSON.parse (saved) : [];
                const localUserBooks = localBorrowed.filter(
                    (book) => !book.borrowedBy || book.borrowedBy === userEmail
                );

                const combined = [...jsonUserBooks];
                for (const item of localUserBooks) {
                    if(!combined.some((b) => b.id === item.id)){
                        combined.push(item);
                    }
                }
                setBorrowedBooks(combined);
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

        const saved = localStorage.getItem('borrowedBooks');
        if(saved) {
            const localBorrowed: Book[] = JSON.parse(saved);
            const updatedLocal = localBorrowed.filter((book) => book.id== bookId);
            localStorage.setItem('borrowedBooks', JSON.stringify(updatedLocal))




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