import {
    faCircleInfo,
    faSliders,
    faLock,
    faShieldHalved,
    faFileSignature,
} from "@fortawesome/free-solid-svg-icons";

export const CONSENT_ICONS = [
    faCircleInfo,     // 0: What we collect
    faSliders,        // 1: How we use it
    faLock,           // 2: How we protect it
    faShieldHalved,   // 3: Your choices
    faFileSignature,  // 4: Your consent
];

export const FALLBACK_PRIVACY_CARDS = [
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