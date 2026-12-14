import OtpInput from './OtpInput';

export default function VerifyForm({
    otp,
    onOtpChange,
    status,
    errorMessage,
    isComplete,
    onSubmit,
}) {
    const isLoading = status === 'loading';

    return (
        <form onSubmit={onSubmit} className="verify-form">
            <OtpInput
                length={6}
                value={otp}
                onChange={onOtpChange}
                hasError={status === 'error'}
                disabled={isLoading}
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
                disabled={!isComplete || isLoading}
            >
                {isLoading ? 'Verifying...' : 'Verify'}
            </button>
        </form>
    );
}