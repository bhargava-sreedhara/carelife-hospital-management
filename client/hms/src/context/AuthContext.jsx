
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState( sessionStorage.getItem("token") || "");

    const login = (authToken) =>{
      setToken(authToken);
      sessionStorage.setItem( "token",authToken );
    }

    const logout = ()=>{
      sessionStorage.removeItem( "token" );
      setToken('');
    }

    return (
      <AuthContext value={ {token, login, logout} }>
          {children}
      </AuthContext>
   );
}

export function useAuth() {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within a AuthProvider.');
  }
  
  return context;
}
