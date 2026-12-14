import { Link } from 'react-router';
import { useScrollReveal } from '../Hooks/useScrollReveal';
import useHomeAuth from '../Hooks/useHomeAuth';
import './CtaSection.css';

function CtaSection() {
    const [ctaRef, isVisible] = useScrollReveal();
    const { isAuthenticated } = useHomeAuth();

    return (
        <section className="cta-section">
            <div className="container">
                <div
                    ref={ctaRef}
                    className={`cta-box reveal ${isVisible ? 'active' : ''}`}
                >
                    <h2>Ready to Build Something Amazing with Rafiq?</h2>
                    <p>
                        Create a free Shater account in under a minute and start your first
                        interactive coding quest today.
                    </p>
                    <div className="cta-actions">
                        {isAuthenticated ? (
                            <Link to="/dashboard" className="btn cta-yellow-btn">
                                Go to Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link to="/signup" className="btn cta-yellow-btn">
                                    Start Learning
                                </Link>
                                <Link to="/login" className="btn cta-outline-btn">
                                    Log In
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default CtaSection;