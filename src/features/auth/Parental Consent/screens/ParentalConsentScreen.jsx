import ConsentInfoCard from '../components/ConsentInfoCard';
import ConsentForm from '../components/ConsentForm';
import consentIllustration from '/src/assets/parental-consent.png';
import './ParentalConsent.css';
import AuthLayout from '../../../../components/layouts/AuthLayout';
import useParentalConsent from '../Hooks/useParentalConsent';
import {
    CONSENT_ICONS,
    FALLBACK_PRIVACY_CARDS,
} from '../constants/privacyCardsData';

function ParentalConsentScreen() {
    const {
        isGuardianConfirmed,
        setIsGuardianConfirmed,
        isDataConsented,
        setIsDataConsented,
        approvalData,
        isLoadingContent,
        isSubmitting,
        canContinue,
        handleSubmit,
    } = useParentalConsent();

    const cardsToRender = approvalData?.content?.length
        ? approvalData.content.map((item, index) => ({
            id: index,
            icon: CONSENT_ICONS[index] || CONSENT_ICONS[0],
            title: item.heading,
            description: item.text,
        }))
        : FALLBACK_PRIVACY_CARDS;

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
                        {approvalData?.description ||
                            "Before creating your child's learning profile, please review how Shater protects their privacy and grant parental permission."}
                    </p>
                </>
            }
        >
            <div className="consent-section">
                <h1>{approvalData?.title || 'Parental Consent'} Required</h1>

                <div className="info-cards">
                    {cardsToRender.map((card) => (
                        <ConsentInfoCard
                            key={card.id}
                            icon={card.icon}
                            title={card.title}
                            description={card.description}
                        />
                    ))}
                </div>

                <ConsentForm
                    isGuardianConfirmed={isGuardianConfirmed}
                    setIsGuardianConfirmed={setIsGuardianConfirmed}
                    isDataConsented={isDataConsented}
                    setIsDataConsented={setIsDataConsented}
                    isDisabled={isLoadingContent || isSubmitting}
                    isSubmitting={isSubmitting}
                    canContinue={canContinue}
                    onSubmit={handleSubmit}
                />
            </div>
        </AuthLayout>
    );
}

export default ParentalConsentScreen;