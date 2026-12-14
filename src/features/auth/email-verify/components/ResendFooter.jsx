export default function ResendFooter({ resendTimer, isResending, onResend }) {
    return (
        <p className="resend-text">
            Didn&apos;t receive an email?{' '}
            {resendTimer > 0 ? (
                <span className="resend-timer">Resend in {resendTimer}s</span>
            ) : (
                <button
                    type="button"
                    onClick={onResend}
                    disabled={isResending}
                    className="resend-btn"
                >
                    {isResending ? 'Sending...' : 'Resend'}
                </button>
            )}
        </p>
    );
}