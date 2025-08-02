import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (token) {
            api.defaults.headers.common['Authorization'] = `Token ${token}`;
            // Here you would typically fetch the user profile
            // For now, we'll assume the token is valid and just need to decode it
            // or fetch user data. Let's keep it simple and skip user fetching for now.
            // In a real app:
            // api.get('auth/user/').then(res => setUser(res.data)).catch(() => {
            //     localStorage.removeItem('token');
            //     setToken(null);
            // });
        }
        setLoading(false);
    }, [token]);

    const login = async (username, password) => {
        try {
            const response = await api.post('auth/login/', { username, password });
            const { token, user } = response.data;
            localStorage.setItem('token', token);
            setToken(token);
            setUser(user);
            api.defaults.headers.common['Authorization'] = `Token ${token}`;
            navigate('/');
        } catch (error) {
            console.error("Login failed", error);
            // You might want to set an error state here
        }
    };

    const register = async (userData) => {
        try {
            const response = await api.post('auth/register/', userData);
            const { token, user } = response.data;
            localStorage.setItem('token', token);
            setToken(token);
            setUser(user);
            api.defaults.headers.common['Authorization'] = `Token ${token}`;
            navigate('/');
        } catch (error) {
            console.error("Registration failed", error);
            // You might want to set an error state here
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        delete api.defaults.headers.common['Authorization'];
        navigate('/login');
    };

    const value = {
        user,
        token,
        login,
        register,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
