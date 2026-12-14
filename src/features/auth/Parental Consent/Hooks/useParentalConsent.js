import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import {
    getApprovalContentService,
    submitParentalApprovalService,
} from '../services/consentService';

export default function useParentalConsent() {
    const [isGuardianConfirmed, setIsGuardianConfirmed] = useState(false);
    const [isDataConsented, setIsDataConsented] = useState(false);
    const [approvalData, setApprovalData] = useState(null);
    const [isLoadingContent, setIsLoadingContent] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchApprovalContent = async () => {
            setIsLoadingContent(true);
            const response = await getApprovalContentService();

            if (response.status && response.data?.id) {
                setApprovalData(response.data);
            } else {
                toast.error(response.message || 'Could not load consent terms.');
            }
            setIsLoadingContent(false);
        };

        fetchApprovalContent();
    }, []);

    const canContinue =
        isGuardianConfirmed &&
        isDataConsented &&
        Boolean(approvalData?.id) &&
        !isSubmitting;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!canContinue) return;

        setIsSubmitting(true);
        const response = await submitParentalApprovalService(approvalData.id);

        if (response.status) {
            toast.success('Parental consent approved!');
            navigate('/dashboard');
        } else {
            toast.error(response.message);
        }
        setIsSubmitting(false);
    };

    return {
        isGuardianConfirmed,
        setIsGuardianConfirmed,
        isDataConsented,
        setIsDataConsented,
        approvalData,
        isLoadingContent,
        isSubmitting,
        canContinue,
        handleSubmit,
    };
}