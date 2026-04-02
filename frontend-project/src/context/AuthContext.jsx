import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // Ni byiza gukoresha function muri useState kuko localStorage isomwa inshuro imwe gusa itangiye
  const [token, setToken] = useState(() => localStorage.getItem('token'));

  // logout twayishyize muri useCallback kugira ngo idahindagurika buri gihe (biroinda amakosa muri useEffect)
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        
        // Reba niba token itararengeje igihe (Exp)
        const currentTime = Date.now() / 1000;
        if (decoded.exp < currentTime) {
          logout();
        } else {
          setUser(decoded.user || decoded); // Rimwe na rimwe data iba iri muri 'user' cyangwa ari 'decoded' yose
        }
      } catch (err) {
        console.error("Token decoding failed:", err);
        logout();
      }
    } else {
      setUser(null);
    }
  }, [token, logout]); // Ongeyeho logout hano kuko iri muri dependency array

  const login = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  const value = {
    user,
    token,
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};