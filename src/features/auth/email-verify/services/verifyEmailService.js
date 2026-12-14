import axiosInstance from "../../../../api/axiosInstance";

export async function verifyEmailService(payload) {
  try {
    const response = await axiosInstance.post("/api/auth/verify-email", payload);
    // console.log("✅ POST verify-email response:", response.data);

    return {
      status: true,
      data: response.data,
    };
  } catch (error) {
    // console.error("❌ POST verify-email error:", error.response?.data || error.message);

    return {
      status: false,
      message:
        error.response?.data?.detail ||
        error.response?.data?.title ||
        "Invalid or expired verification code.",
    };
  }
}

// اعادة ارسال الرمز
export async function resendVerificationOtpService(email) {
  try {
    const response = await axiosInstance.post("/api/auth/resend-verification-otp", {
      email,
    });
    console.log("✅ POST resend-verification-otp response:", response.data);

    return {
      status: true,
      data: response.data,
    };
  } catch (error) {
    console.error("❌ POST resend-verification-otp error:", error.response?.data || error.message);

    return {
      status: false,
      message:
        error.response?.data?.detail ||
        error.response?.data?.title ||
        "Failed to resend verification code. Please try again.",
    };
  }
}