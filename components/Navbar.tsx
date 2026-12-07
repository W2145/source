import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar() {
    return (
        <nav className='navbar'>
            <Link to="/" className= "navbar-brand">
            Student Library
            </Link>

            <div className='navbar-links'>
                <Link to="/" className="nav-link">
                Catalog
                </Link>

                <Link to="/my-books" className="nav-link">
                My Books
                </Link>

                <Link to='/login' className="nav-link">
                Login
                </Link>
                
            </div>

        </nav>
    );
};