import axiosInstance from "../../../api/axiosInstance";

export async function logoutService() {
    try {
        const refreshToken = localStorage.getItem("refreshToken");
        const response = await axiosInstance.post("/api/auth/logout", {
            refreshToken,
        });
        return { status: true, data: response.data };
    } catch (error) {
        return {
            status: false,
            message:
                error.response?.data?.detail ||
                error.response?.data?.title ||
                "Session ended locally.",
        };
    }
}