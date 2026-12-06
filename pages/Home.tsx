import booksData from '../data/books.json';
import BookCard from '../components/BookCard';
import type { Book } from '../types/book';

// @ts-ignore
import '../styles/Home.css';

  const books: Book[] = booksData as Book[];
  //this type imported JSON data as array of book objects
  export default function Home() {
  return(
    <main className="home-container">
        {/* Page title */}
        <h1>University Library</h1>
        <p className="home-subtitle">
            browse our great collection of amazing computer science textbooks and their descriptions
        </p>

        {/* Grid container styles from Home.css*/}
        <div className='book-grid'>
        {/*Map through books array.
        For each book object, we render a BookCard component and pass the book object as a prop.
        'key={book.id} is required by React to uniquely identify items in a list.
        */}
        {books.map ((book) => (
            <BookCard key= {book.id} book={book} />
        ))}
        </div>

    </main>
  );
  }
