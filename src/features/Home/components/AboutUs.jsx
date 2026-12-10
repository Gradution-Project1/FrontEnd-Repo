import { useScrollReveal } from '../Hooks/useScrollReveal';
import './AboutUs.css';

const WHY_SHATER_CARDS = [
    {
        id: 'interactive',
        icon: 'fa-solid fa-laptop-code',
        title: 'Interactive Learning',
        description:
            'Learn programming through engaging, hands-on experiences—no dry lectures or passive videos.',
    },
    {
        id: 'ai-assist',
        icon: 'fa-solid fa-robot',
        title: 'AI-Powered Assistance',
        description:
            'Rafiq gives personalized hints and encouragement right when a learner gets stuck, fostering independence.',
    },
    {
        id: 'gamified',
        icon: 'fa-solid fa-trophy',
        title: 'Gamified Progress',
        description:
            'Earn coding badges, keep learning streaks alive, and unlock creative mini-projects as skills grow.',
    },
    {
        id: 'parent-trusted',
        icon: 'fa-solid fa-shield-halved',
        title: 'Safe & Parent-Trusted',
        description:
            'Ad-free workspace with clear weekly parent reports showing concepts mastered and time spent creating.',
    },
];

function WhyCard({ card, index }) {
    const [cardRef, cardVisible] = useScrollReveal({ threshold: 0.15 });

    return (
        <article
            ref={cardRef}
            className={`why-card reveal ${cardVisible ? 'active' : ''}`}
            style={{ transitionDelay: `${index * 120}ms` }}
        >
            <h3>{card.title}</h3>
            <div className="card-body">
                <i className={`${card.icon} card-icon`} aria-hidden="true"></i>
                <p>{card.description}</p>
            </div>
        </article>
    );
}

function AboutUs() {
    const [headerRef, headerVisible] = useScrollReveal();
    const [waveRef, waveVisible] = useScrollReveal();

    return (
        <section className="why-shater" id="about">
            <div className="container">
                <div
                    ref={headerRef}
                    className={`section-header reveal ${headerVisible ? 'active' : ''}`}
                >
                    <span className="section-tag">WHY SHATER?</span>
                    <h2>Playful for Kids, Structured and Trustworthy for Parents.</h2>
                </div>

                <div className="cards-wrapper">
                    <svg
                        ref={waveRef}
                        className={`cards-wave-line reveal ${waveVisible ? 'active' : ''}`}
                        viewBox="0 0 1200 220"
                        fill="none"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M 120 75 Q 280 95, 420 125 T 760 85 T 1080 145"
                            stroke="#3c70e6"
                            strokeWidth="2"
                            strokeDasharray="6 6"
                            strokeLinecap="round"
                        />
                    </svg>

                    <div className="cards-grid">
                        {WHY_SHATER_CARDS.map((card, index) => (
                            <WhyCard key={card.id} card={card} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutUs;