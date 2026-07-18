import { createContext, useState } from 'react';
import { setToken, clearToken, setUser, getUser } from '../../utils/authStorage';
export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUserState] = useState(getUser());

    const login = (userData, token) => {
        setToken(token);
        setUser(userData);
        setUserState(userData);
    };

    const logout = () => {
        clearToken();
        localStorage.removeItem('user');
        setUserState(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
