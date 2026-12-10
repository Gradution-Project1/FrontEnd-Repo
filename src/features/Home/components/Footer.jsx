import { Link } from 'react-router';
import logo from '../../../assets/logo.png';
import './Footer.css';

function Footer() {
    return (
        <footer className="footer" id="contact">
            <div className="container">
                <div className="footer-grid">
                    {/* العمود الأول: الشعار والوصف */}
                    <div className="footer-brand">
                        <a href="#hero" className="footer-logo">
                            <img src={logo} alt="Shater Logo" />
                        </a>
                        <p>
                            Interactive AI-powered coding education built to spark creativity
                            in children and confidence in parents.
                        </p>
                    </div>

                    {/* العمود الثاني: روابط المنصة */}
                    <div className="footer-links">
                        <h4>Platform</h4>
                        <ul>
                            <li><a href="#hero">Home</a></li>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#how-it-works">How It Works</a></li>
                        </ul>
                    </div>

                    {/* العمود الثالث: التواصل */}
                    <div className="footer-contact">
                        <h4>Contact Us</h4>
                        <p>Questions from parents or schools? We're happy to help.</p>
                        <a href="mailto:shaterEdu@gmail.com" className="footer-email">
                            <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                            shaterEdu@gmail.com
                        </a>
                    </div>
                </div>

                {/* الشريط السفلي لحقوق الملكية */}
                <div className="footer-bottom">
                    <p>© 2026 Shater Education. All rights reserved.</p>
                    <div className="footer-legal">
                        <Link to="/privacy-policy">Privacy Policy</Link>
                        <Link to="/terms-of-service">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;