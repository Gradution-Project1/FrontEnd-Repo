import { useState } from 'react';
import { Link, useNavigate } from 'react-router';

import ConsentInfoCard from '../components/ConsentInfoCard';
import consentIllustration from '/src/assets/parental-consent.png';
import './ParentalConsent.css';
import AuthLayout from '../../../../components/layouts/AuthLayout';
import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleInfo,
  faSliders,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";

const PRIVACY_CARDS = [
  {
    id: "collect",
    icon: faCircleInfo,
    title: "Information We Collect",
    description:
      "Only a child's first name or nickname, age range, lesson progress, and saved Blocks or Coding projects.",
  },
  {
    id: "use",
    icon: faSliders,
    title: "How We Use It",
    description:
      "Just to personalize coding lessons, provide AI learning hints, and generate weekly progress insights for parents.",
  },
  {
    id: "control",
    icon: faShieldHalved,
    title: "Parent Control",
    description:
      "Review, export, or permanently delete your child's profile and data anytime from Parent Settings or by email.",
  },
];

function ParentalConsentScreen() {
    const [isGuardianConfirmed, setIsGuardianConfirmed] = useState(false);
    const [isDataConsented, setIsDataConsented] = useState(false);
    const navigate = useNavigate();

    const canContinue = isGuardianConfirmed && isDataConsented;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!canContinue) return;
        navigate('/dashboard');
    };

    return (
        <AuthLayout
            sidebarContent={
                <>
                    <div className="illustration-frame">
                        <img
                            src={consentIllustration}
                            alt="Parents and child learning safely with Shater"
                        />
                    </div>
                    <p className="sidebar-caption">
                        Before creating your child's learning profile, please review how
                        Shater protects their privacy and grant parental permission.
                    </p>
                </>
            }
        >
            <div className="consent-section">
                <h1>Parental Consent Required</h1>

                <div className="info-cards">
                    {PRIVACY_CARDS.map((card) => (
                        <ConsentInfoCard
                            key={card.id}
                            icon={card.icon}
                            title={card.title}
                            description={card.description}
                        />
                    ))}
                </div>

                <form className="consent-form" onSubmit={handleSubmit}>
                    <h2>Required Parental Consent</h2>

                    <label
                        className={`checkbox-card ${isGuardianConfirmed ? 'checked' : ''}`}
                    >
                        <input
                            type="checkbox"
                            checked={isGuardianConfirmed}
                            onChange={(e) => setIsGuardianConfirmed(e.target.checked)}
                        />
                        <span>
                            I confirm that I am the child's parent or legal guardian and have
                            the authority to create this account.
                        </span>
                    </label>

                    <label className={`checkbox-card ${isDataConsented ? 'checked' : ''}`}>
                        <input
                            type="checkbox"
                            checked={isDataConsented}
                            onChange={(e) => setIsDataConsented(e.target.checked)}
                        />
                        <span>
                            I consent to the collection and use of my child's data as
                            described in the{' '}
                            <Link
                                to="/privacy-policy"
                                onClick={(e) => e.stopPropagation()}
                                className="policy-link"
                            >
                                Children's Privacy Policy
                            </Link>
                            .
                        </span>
                    </label>

                    <div className="form-actions">
                        <Link to="/start-learning" className="back-link">
                            <FontAwesomeIcon icon={faArrowLeft} />
                            Back to Account Setup
                        </Link>

                        <button
                            type="submit"
                            className="continue-btn"
                            disabled={!canContinue}
                        >
                            Agree &amp; Continue
                            <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
                        </button>
                    </div>
                </form>
            </div>
        </AuthLayout>
    );
}

export default ParentalConsentScreen;