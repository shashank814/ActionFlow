import { createContext, useContext, useEffect, useState } from "react";
import { loginUser, registerUser, getCurrentUser } from "../services/authServices.js";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  useEffect(() => {
    if (!localStorage.getItem("actionflow_token")) { setInitializing(false); return; }
    getCurrentUser().then((result) => setUser(result.user)).catch(() => localStorage.removeItem("actionflow_token")).finally(() => setInitializing(false));
  }, []);
  const login = async (credentials) => { const result = await loginUser(credentials); localStorage.setItem("actionflow_token", result.token); setUser(result.user); return result; };
  const register = async (data) => { const result = await registerUser(data); localStorage.setItem("actionflow_token", result.token); setUser(result.user); return result; };
  const logout = () => { localStorage.removeItem("actionflow_token"); setUser(null); };
  return <AuthContext.Provider value={{ user, initializing, login, register, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
