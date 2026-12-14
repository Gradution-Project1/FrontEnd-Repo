import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { Authcontext } from "../../../context/Authprovider";
import { logoutService } from "../services/logoutService";

export default function useHomeAuth() {
    const { token, settoken } = useContext(Authcontext);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const navigate = useNavigate();

    const isAuthenticated = Boolean(token);

    const handleLogout = async () => {
        if (isLoggingOut) return;
        setIsLoggingOut(true);

        await logoutService();

        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        settoken(null);

        setIsLoggingOut(false);
        toast.success("Logged out successfully");
        navigate("/login");
    };

    return {
        isAuthenticated,
        isLoggingOut,
        handleLogout,
    };
}