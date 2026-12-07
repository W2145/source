import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

export default function Navbar() {

    const navigate = useNavigate();

    const isLoggedIn = localStorage.getItem('token') !== null;

    function handleLogout() {
        localStorage.removeItem('token');
        localStorage.removeItem('userEmail');
        alert('You have been logged out successfully');
        navigate('/login');
    }


    return (
        <nav className='navbar'>
            <div className='navbar-brand'>Student Library</div>
            

            <div className='navbar-links'>
                <Link to="/" className="nav-link">
                Home
                </Link>

                {isLoggedIn && <Link to="/My-books" className="nav-link"> My Books</Link>}

                {!isLoggedIn ? (
                    <Link to="/login" className="login-link">
                        Login
                    </Link> 
                ) : ( 
                    <button onClick={handleLogout} className="logout-btn"> Log Out</button>
                )}

                
            </div>

        </nav>
    );
};