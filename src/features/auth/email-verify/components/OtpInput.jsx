import { useEffect, useRef } from 'react';
import './OtpInput.css';

function OtpInput({ length = 6, value, onChange, hasError = false, disabled = false }) {
    const inputsRef = useRef([]);

    // تركيز تلقائي على أول خانة عند فتح الصفحة
    useEffect(() => {
        inputsRef.current[0]?.focus();
    }, []);

    const handleChange = (index, e) => {
        if (disabled) return;
        const val = e.target.value.replace(/\D/g, '');
        if (!val) return;

        const newOtp = [...value];
        newOtp[index] = val.slice(-1);
        onChange(newOtp);

        if (index < length - 1) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (disabled) return;
        if (e.key === 'Backspace') {
            e.preventDefault();
            const newOtp = [...value];

            if (newOtp[index]) {
                newOtp[index] = '';
                onChange(newOtp);
            } else if (index > 0) {
                newOtp[index - 1] = '';
                onChange(newOtp);
                inputsRef.current[index - 1]?.focus();
            }
        } else if (e.key === 'ArrowLeft' && index > 0) {
            inputsRef.current[index - 1]?.focus();
        } else if (e.key === 'ArrowRight' && index < length - 1) {
            inputsRef.current[index + 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        if (disabled) return;
        e.preventDefault();
        const pasted = e.clipboardData
            .getData('text')
            .replace(/\D/g, '')
            .slice(0, length);

        if (!pasted) return;

        const newOtp = Array(length).fill('');
        pasted.split('').forEach((char, i) => {
            newOtp[i] = char;
        });
        onChange(newOtp);

        const nextIndex = Math.min(pasted.length, length - 1);
        inputsRef.current[nextIndex]?.focus();
    };

    return (
        <div
            className={`otp-group ${hasError ? 'otp-group--error' : ''}`}
            onPaste={handlePaste}
        >
            {Array.from({ length }).map((_, index) => (
                <input
                    key={index}
                    ref={(el) => (inputsRef.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    disabled={disabled}
                    value={value[index] || ''}
                    onChange={(e) => handleChange(index, e)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className={`otp-box ${value[index] ? 'filled' : ''}`}
                    aria-label={`Verification digit ${index + 1}`}
                />
            ))}
        </div>
    );
}

export default OtpInput;