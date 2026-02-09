import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

    // initialize from localStorage
    const [authCredentials, setAuthCredentials] = useState(() => {
        const storedAuth = localStorage.getItem('authCredentials');
        return storedAuth ? JSON.parse(storedAuth) : null;
    });

    const login = (data) => {
        setAuthCredentials(data);
        localStorage.setItem('authCredentials', JSON.stringify(data));
    };

    const logout = () => {
        setAuthCredentials(null);
        localStorage.removeItem('authCredentials');
    };

    return (
        <AuthContext.Provider value={{ authCredentials, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
