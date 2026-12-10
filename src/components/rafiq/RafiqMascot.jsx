import './RafiqMascot.css';

const PETAL_ANGLES = ['0deg', '72deg', '144deg', '216deg', '288deg'];

function RafiqMascot({
    message = "Hi, I’m Rafiq. Your AI Companion!",
    variant = 'dark',
    mood = 'happy',
    badgeIcon = null,
}) {
    return (
        <div className={`rafiq rafiq--${variant} rafiq--${mood}`}>
            {message && <div className="rafiq__message">{message}</div>}

            <div className="rafiq__card">
                {badgeIcon && (
                    <span className="rafiq__badge" aria-hidden="true">
                        <i className={badgeIcon}></i>
                    </span>
                )}

                <div className="rafiq__char">
                    {PETAL_ANGLES.map((angle) => (
                        <div
                            key={angle}
                            className="circle"
                            style={{ '--angle': angle }}
                        />
                    ))}

                    <div className="rafiq__face">
                        <div className="eyes">
                            <span className="eye" />
                            <span className="eye" />
                        </div>

                        <svg
                            className="mouth-svg"
                            width="32"
                            height="16"
                            viewBox="0 0 32 16"
                            fill="none"
                        >
                            <path
                                d="M 5 5 Q 16 16 27 5"
                                stroke="#ffffff"
                                strokeWidth="7"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>

                    <div className="rafiq__hand" />
                </div>
            </div>
        </div>
    );
}

export default RafiqMascot;