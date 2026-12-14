import { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import {
    verifyEmailService,
    resendVerificationOtpService,
} from '../services/verifyEmailService';
import { Authcontext } from '../../../../context/Authprovider';

export default function useVerifyEmail() {
    const [otp, setOtp] = useState(Array(6).fill(''));
    const [resendTimer, setResendTimer] = useState(0);
    const [isResending, setIsResending] = useState(false);
    const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'error'
    const [errorMessage, setErrorMessage] = useState('');
    const [rafiqMessage, setRafiqMessage] = useState(
        'Just sent you a code to your inbox'
    );

    const navigate = useNavigate();
    const location = useLocation();
    const { settoken } = useContext(Authcontext);

    const userEmail = location.state?.email || localStorage.getItem('pendingEmail') || '';
    const isComplete = otp.every((digit) => digit !== '');

    useEffect(() => {
        if (location.state?.email) {
            localStorage.setItem('pendingEmail', location.state.email);
        }
    }, [location.state?.email]);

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

        if (!userEmail) {
            setStatus('error');
            setErrorMessage('Email not found. Please sign up again.');
            return;
        }

        const code = otp.join('');
        setStatus('loading');
        setRafiqMessage('Checking your magic code...');

        const response = await verifyEmailService({ email: userEmail, otp: code });

        if (response.status) {
            const { accessToken, refreshToken } = response.data;
            if (accessToken) {
                localStorage.setItem('accessToken', accessToken);
                localStorage.setItem('refreshToken', refreshToken);
                localStorage.removeItem('pendingEmail');
                settoken(accessToken);
            }

            setStatus('idle');
            toast.success('Email verified successfully!');
            navigate('/parental-consent');
        } else {
            if (response.message?.toLowerCase().includes('already verified')) {
                toast.info('Your email is already verified!');
                navigate('/login');
                return;
            }
            setStatus('error');
            setErrorMessage(response.message);
            setRafiqMessage("Oops! That code didn't match. Try again!");
            toast.error(response.message);
        }
    };

    const handleResend = async () => {
        if (resendTimer > 0 || isResending || !userEmail) return;

        setIsResending(true);
        setStatus('idle');
        setErrorMessage('');
        setRafiqMessage('Sending a fresh code to your inbox...');

        const response = await resendVerificationOtpService(userEmail);

        if (response.status) {
            setOtp(Array(6).fill(''));
            setResendTimer(30);
            setRafiqMessage('Sent a fresh code! Check your inbox.');
            toast.success('A new verification code has been sent to your email.');
        } else {
            setRafiqMessage('Could not send a new code right now.');
            toast.error(response.message);
        }

        setIsResending(false);
    };

    return {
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
    };
}