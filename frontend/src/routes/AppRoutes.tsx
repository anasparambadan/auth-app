import { Routes, Route } from 'react-router-dom'
import Login from '../pages/Login/Login'
import Register from '../pages/Register/Register'
import ProtectedRoute from './protectedRoutes'
import Dashboard from '../pages/Dashboard/Dashboard'
import { Navigate } from 'react-router-dom'
import Profile from '../pages/Profile/Profile'
const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='/dashboard' element={<ProtectedRoute> <Dashboard /> </ProtectedRoute>} />
            <Route path='/profile' element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        </Routes>)
}

export default AppRoutes