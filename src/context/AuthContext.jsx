import { createContext, useContext, useState, useEffect } from "react";
import axiosInstance from "../utils/axiosInstance";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check if user is logged in on app load
    useEffect(() => {
        const checkUser = async () => {
            try {
                // Matches router.route("/current-user").get(verifyJWT, getCurrentUser)
                const response = await axiosInstance.get("/users/current-user");
                if (response.data?.data) {
                    setUser(response.data.data);
                } else {
                    setUser(null);
                }
            } catch (error) {
                console.log("Not logged in");
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        checkUser();
    }, []);

    const login = (userData, accessToken) => {
        setUser(userData);
        localStorage.setItem("accessToken", accessToken);
    };

    const logout = async () => {
        try {
            await axiosInstance.post("/users/logout");
            setUser(null);
            localStorage.removeItem("accessToken");
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);