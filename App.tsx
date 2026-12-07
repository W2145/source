import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import MyBooks from './pages/MyBooks';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login/>} />

        <Route element={<ProtectedRoute/>}>
          <Route path="/my-books" element={<MyBooks/>} />
        </Route> 
      </Routes>
    </BrowserRouter>
  );
}