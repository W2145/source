import { Navigate, Outlet} from 'react-router-dom';

export default function ProtectedRoute() {
    const userToken = localStorage.getItem('token');

    if (userToken === null){
        return <Navigate to="/login"/>;
    }

    return <Outlet />;
}