import axiosInstance from "../../../../api/axiosInstance";

// 1. جلب بيانات الموافقة
export async function getApprovalContentService() {
    try {
        const response = await axiosInstance.get("/api/parent/approval-content");
        // console.log("✅ GET approval-content response:", response.data);

        return {
            status: true,
            data: response.data.data,
        };
    } catch (error) {
        // console.error("❌ GET approval-content error:", error.response?.data || error.message);

        return {
            status: false,
            message:
                error.response?.data?.detail ||
                error.response?.data?.title ||
                "Failed to load parental consent details.",
        };
    }
}

// 2. إرسال الموافقة
export async function submitParentalApprovalService(contentId) {
    try {
        const response = await axiosInstance.post("/api/parent/approval", {
            contentId,
            decision: "approved",
        });
        // console.log("✅ POST approval response:", response.data);

        return {
            status: true,
            data: response.data,
        };
    } catch (error) {
        // console.error("❌ POST approval error:", error.response?.data || error.message);

        return {
            status: false,
            message:
                error.response?.data?.detail ||
                error.response?.data?.title ||
                "Failed to submit parental consent. Please try again.",
        };
    }
}