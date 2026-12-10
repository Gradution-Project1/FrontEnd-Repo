import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import OtpInput from '../components/OtpInput';
import './VerifyEmail.css';
import AuthLayout from '../../../../components/layouts/AuthLayout';
import RafiqMascot from '../../../../components/rafiq/RafiqMascot';

function VerifyEmailScreen() {
    const [otp, setOtp] = useState(Array(6).fill(''));
    const [resendTimer, setResendTimer] = useState(0);
    const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'error'
    const [errorMessage, setErrorMessage] = useState('');
    const [rafiqMessage, setRafiqMessage] = useState(
        'Just sent you a code to your inbox'
    );

    const navigate = useNavigate();
    const location = useLocation();

    const userEmail = location.state?.email || 'mahmoud@gmail.com';
    const isComplete = otp.every((digit) => digit !== '');

    useEffect(() => {
        if (resendTimer <= 0) return;
        const timer = setInterval(() => {
            setResendTimer((prev) => prev - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [resendTimer]);

    const handleOtpChange = (newOtp) => {
        setOtp(newOtp);
        if (status === 'error') {
            setStatus('idle');
            setErrorMessage('');
            setRafiqMessage('Just sent you a code to your inbox');
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        if (!isComplete || status === 'loading') return;

        const code = otp.join('');
        setStatus('loading');
        setRafiqMessage('Checking your magic code...');

        // محاكاة طلب الـ API (تُستبدل بطلب الـ Backend الفعلي لاحقاً)
        setTimeout(() => {
            // للتجربة: اعتبري كود "000000" كود خاطئ لاختبار حالة الخطأ
            if (code === '000000') {
                setStatus('error');
                setErrorMessage('Invalid verification code. Please check and try again.');
                setRafiqMessage("Oops! That code didn't match. Try again!");
            } else {
                setStatus('idle');
                navigate('/parental-consent', { state: { email: userEmail } });
            }
        }, 800);
    };

    const handleResend = () => {
        if (resendTimer > 0) return;
        setOtp(Array(6).fill(''));
        setStatus('idle');
        setErrorMessage('');
        setResendTimer(30);
        setRafiqMessage('Sent a fresh code! Check your inbox.');
    };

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

                <form onSubmit={handleVerify} className="verify-form">
                    <OtpInput
                        length={6}
                        value={otp}
                        onChange={handleOtpChange}
                        hasError={status === 'error'}
                        disabled={status === 'loading'}
                    />

                    {errorMessage && (
                        <p className="verify-error-msg" role="alert">
                            <i className="fa-solid fa-circle-exclamation" aria-hidden="true"></i>
                            {errorMessage}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="verify-btn"
                        disabled={!isComplete || status === 'loading'}
                    >
                        {status === 'loading' ? 'Verifying...' : 'Verify'}
                    </button>
                </form>

                <p className="resend-text">
                    Didn&apos;t receive an email?{' '}
                    {resendTimer > 0 ? (
                        <span className="resend-timer">Resend in {resendTimer}s</span>
                    ) : (
                        <button
                            type="button"
                            onClick={handleResend}
                            className="resend-btn"
                        >
                            Resend
                        </button>
                    )}
                </p>
            </div>
        </AuthLayout>
    );
}

export default VerifyEmailScreen;