import { Link } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight, faSpinner } from '@fortawesome/free-solid-svg-icons';
import ConsentCheckbox from './ConsentCheckbox';

export default function ConsentForm({
    isGuardianConfirmed,
    setIsGuardianConfirmed,
    isDataConsented,
    setIsDataConsented,
    isDisabled,
    isSubmitting,
    canContinue,
    onSubmit,
}) {
    return (
        <form className="consent-form" onSubmit={onSubmit}>
            <h2>Required Parental Consent</h2>

            <ConsentCheckbox
                checked={isGuardianConfirmed}
                onChange={setIsGuardianConfirmed}
                disabled={isDisabled}
            >
                I confirm that I am the child&apos;s parent or legal guardian and have
                the authority to create this account.
            </ConsentCheckbox>

            <ConsentCheckbox
                checked={isDataConsented}
                onChange={setIsDataConsented}
                disabled={isDisabled}
            >
                I consent to the collection and use of my child&apos;s data as
                described in the{' '}
                <Link
                    to="/privacy-policy"
                    onClick={(e) => e.stopPropagation()}
                    className="policy-link"
                >
                    Children&apos;s Privacy Policy
                </Link>
                .
            </ConsentCheckbox>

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
                    {isSubmitting ? (
                        <>
                            <FontAwesomeIcon icon={faSpinner} spin />
                            Submitting...
                        </>
                    ) : (
                        <>
                            Agree &amp; Continue
                            <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
                        </>
                    )}
                </button>
            </div>
        </form>
    );
}