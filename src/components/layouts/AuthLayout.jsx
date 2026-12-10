import { Link } from 'react-router';
import logo from '/src/assets/logo.png';
import './AuthLayout.css';

function AuthLayout({ sidebarContent, children }) {
    return (
        <div className="auth-layout">
            {/* الجانب الأيسر */}
            <aside className="auth-sidebar">
                <div className="sidebar-circle circle-top" aria-hidden="true"></div>
                <div className="sidebar-circle circle-bottom" aria-hidden="true"></div>

                <Link to="/" className="sidebar-logo">
                    <img src={logo} alt="Shater Logo" />
                </Link>

                <div className="sidebar-center">{sidebarContent}</div>
            </aside>

            {/* الجانب الأيمن */}
            <main className="auth-main">
                <div className="auth-content">{children}</div>

                <footer className="auth-footer">
                    <span>© 2026 Shater Education</span>
                    <div className="auth-footer__links">
                        <Link to="/privacy-policy">Privacy</Link>
                        <Link to="/parent-help">Parent Help</Link>
                    </div>
                </footer>
            </main>
        </div>
    );
}

export default AuthLayout;