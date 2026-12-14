import './VerifyEmail.css';
import AuthLayout from '../../../../components/layouts/AuthLayout';
import RafiqMascot from '../../../../components/rafiq/RafiqMascot';
import useVerifyEmail from '../Hooks/useVerifyEmail';
import VerifyForm from '../components/VerifyForm';
import ResendFooter from '../components/ResendFooter';

function VerifyEmailScreen() {
    const {
        otp,
        resendTimer,
        isResending,
        status,
        errorMessage,
        rafiqMessage,
        userEmail,
        isComplete,
        handleOtpChange,
        handleVerify,
        handleResend,
    } = useVerifyEmail();

    return (
        <AuthLayout
            sidebarContent={
                <RafiqMascot
                    variant="light"
                    mood={status === 'loading' ? 'thinking' : 'idle'}
                    message={rafiqMessage}
                    badgeIcon="fa-solid fa-envelope"
                />
            }
        >
            <div className="verify-section">
                <h1>Please check your email</h1>
                <p className="verify-subtitle">
                    We&apos;ve sent a code to{' '}
                    <span className="verify-email">{userEmail}</span>
                </p>

                <VerifyForm
                    otp={otp}
                    onOtpChange={handleOtpChange}
                    status={status}
                    errorMessage={errorMessage}
                    isComplete={isComplete}
                    onSubmit={handleVerify}
                />

                <ResendFooter
                    resendTimer={resendTimer}
                    isResending={isResending}
                    onResend={handleResend}
                />
            </div>
        </AuthLayout>
    );
}

export default VerifyEmailScreen;