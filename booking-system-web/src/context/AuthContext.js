import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const checkUser = useCallback(async () => {
        try {
            // QUAN TRỌNG: Phải lấy CSRF cookie TRƯỚC khi gọi /api/me 
            // để trình duyệt thiết lập session chính xác trên localhost
            await api.get('/sanctum/csrf-cookie');
            
            const response = await api.get('/api/me');
            setUser(response.data);
            console.log('Session restored for:', response.data.username);
        } catch (error) {
            console.warn('No active session found');
            setUser(null);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        checkUser();
    }, [checkUser]);

    const login = async (loginIdentifier, password) => {
        try {
            await api.get('/sanctum/csrf-cookie');
            const response = await api.post('/api/login', { login: loginIdentifier, password });
            setUser(response.data.user);
            return { success: true };
        } catch (error) {
            return { 
                success: false, 
                message: error.response?.data?.message || 'Login failed' 
            };
        }
    };

    const register = async (name, username, email, password, password_confirmation) => {
        try {
            await api.get('/sanctum/csrf-cookie');
            const response = await api.post('/api/register', { 
                name, username, email, password, password_confirmation 
            });
            setUser(response.data.user);
            return { success: true };
        } catch (error) {
            return { 
                success: false, 
                message: error.response?.data?.message || 'Registration failed' 
            };
        }
    };

    const logout = async () => {
        try {
            await api.post('/api/logout');
        } catch (error) {
            console.error('Logout error', error);
        } finally {
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin: user?.role === 'admin' }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
