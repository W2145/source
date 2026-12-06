import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/login.css';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage,setErrorMessage] = useState('');
    const navigate = useNavigate();


    function handleFormSubmit(event: React.FormEvent) {
        event.preventDefault();

        if (email === '' || password === '') {
            setErrorMessage('Please fill in all fields.');
            return;
        }

        if (!email.includes('@')){
            setErrorMessage('Please enter a valid student email address.')
            return;
        }

        if (password.length < 6) {
            setErrorMessage('Password must be at least 6 characters long.');
            return;
        }

        setErrorMessage('');

        localStorage.setItem('token', 'nonreal-jwt-token');
        localStorage.setItem('userEmail', email);

        navigate('/');

    }

    return (
        <div className = "login-page"> 
        <div className = "login-box">
        <h2>Login</h2>
        <p>Log in to view and borrow library books.</p>
        {errorMessage !== '' && (
            <p className = "error-text">{errorMessage}</p>
        )}

        <form onSubmit = {handleFormSubmit}> 
        <div className = "input-group">
            <label htmlFor='emailInput'>student Email </label>
            <input
            id = 'emailInput'
            type = 'email'
            value = {email}
            onChange = {(e) => setEmail(e.target.value)}
            placeholder = "w1234567@westminster.ac.uk"
            />
            </div>

            <div className = "input-group">
                <label htmlFor='passwordInput'>Password</label>
                <input 
                id = 'passwordInput'
                type = 'password'
                value = {password}
                onChange = {(e) => setPassword(e.target.value)}
                placeholder = "Enter your password"
                />    
            </div>

            <button type = 'submit' className="submit-btn">
                Login
            </button>
        </form>
        </div>
        </div>
    );

};