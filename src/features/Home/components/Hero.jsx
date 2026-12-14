import { Link } from 'react-router';
import './Hero.css';
import RafiqMascot from '../../../components/rafiq/RafiqMascot';
import useHomeAuth from '../Hooks/useHomeAuth';

function Hero() {
    const { isAuthenticated } = useHomeAuth();

    return (
        <section className="hero-section" id="hero">
            <div className="container">
                <div className="content">
                    <h2>
                        Your Child&apos;s Journey Into the <br />
                        World of Coding <span className="text-blue">Starts Here.</span>
                    </h2>
                    <p>
                        Discover a smarter and more exciting way to learn programming through
                        interactive lessons, personalized AI assistance, and fun challenges.
                    </p>
                    <div className="actions">
                        <Link
                            className="btn blue-btn"
                            to={isAuthenticated ? '/dashboard' : '/signup'}
                        >
                            {isAuthenticated ? 'Go to Dashboard' : 'Start Learning'}
                        </Link>
                        <a className="btn white-btn" href="#about">
                            Explore Shater
                        </a>
                    </div>
                </div>

                <RafiqMascot />
            </div>

            <div className="circle-decoration-section circle--top-right"></div>
            <div className="circle-decoration-section circle--bottom-left"></div>
        </section>
    );
}

export default Hero;