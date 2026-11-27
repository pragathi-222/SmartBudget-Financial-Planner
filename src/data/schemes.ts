import { GovernmentScheme } from '../types/budget';

export const GOVERNMENT_SCHEMES: GovernmentScheme[] = [
  {
    id: 'pmjdy',
    category: 'banking',
    name: {
      en: 'PM Jan Dhan Yojana (PMJDY)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ್ ಧನ್ ಯೋಜನೆ (PMJDY)',
    },
    shortTag: {
      en: 'Financial Inclusion & Zero-Balance Banking',
      kn: 'ಆರ್ಥಿಕ ಸೇರ್ಪಡೆ ಮತ್ತು ಶೂನ್ಯ-ಶಿಲ್ಕು ಬ್ಯಾಂಕಿಂಗ್',
    },
    ministry: {
      en: 'Department of Financial Services, Ministry of Finance',
      kn: 'ಹಣಕಾಸು ಸೇವೆಗಳ ಇಲಾಖೆ, ಹಣಕಾಸು ಸಚಿವಾಲಯ',
    },
    description: {
      en: 'A national financial inclusion mission ensuring every household has access to basic banking services, remittance, credit, insurance, and pension in an affordable manner.',
      kn: 'ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೂ ಕೈಗೆಟುಕುವ ದರದಲ್ಲಿ ಬ್ಯಾಂಕ್ ಖಾತೆ, ಹಣ ವರ್ಗಾವಣೆ, ಸಾಲ, ವಿಮೆ ಮತ್ತು ಪಿಂಚಣಿ ಸೇವೆಗಳನ್ನು ಒದಗಿಸುವ ರಾಷ್ಟ್ರೀಯ ಆರ್ಥಿಕ ಸೇರ್ಪಡೆ ಯೋಜನೆಯಾಗಿದೆ.',
    },
    eligibility: {
      en: [
        'Any Indian citizen aged 10 years and above who does not have a bank account.',
        'Minors aged above 10 years can open and operate the account independently; minors below 10 years can open an account through a parent or guardian.',
        'Valid KYC document (such as Aadhaar, Voter ID, Driving Licence, PAN, Passport, or NREGA job card) is required.',
      ],
      kn: [
        'ಬ್ಯಾಂಕ್ ಖಾತೆ ಇಲ್ಲದ 10 ವರ್ಷ ಮತ್ತು ಅದಕ್ಕಿಂತ ಮೇಲ್ಪಟ್ಟ ಯಾವುದೇ ಭಾರತೀಯ ನಾಗರಿಕರು ಖಾತೆ ತೆರೆಯಬಹುದು.',
        '10 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಅಪ್ರಾಪ್ತರು ಸ್ವತಂತ್ರವಾಗಿ ಖಾತೆ ನಿರ್ವಹಿಸಬಹುದು; 10 ವರ್ಷದೊಳಗಿನವರು ಪೋಷಕರ ಮೂಲಕ ಖಾತೆ ತೆರೆಯಬಹುದು.',
        'ಮಾನ್ಯ KYC ದಾಖಲೆಗಳು (ಆಧಾರ್, ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ, ಚಾಲನಾ ಪರವಾನಗಿ, PAN, ಪಾಸ್‌ಪೋರ್ಟ್ ಇತ್ಯಾದಿ) ಅಗತ್ಯವಿದೆ.',
      ],
    },
    benefits: {
      en: [
        'Basic Savings Bank Deposit (BSBD) account with no minimum balance requirement.',
        'Free RuPay Debit Card with accidental insurance cover (₹1 lakh; ₹2 lakh for accounts opened after 28 August 2018 subject to active card usage rules).',
        'Overdraft facility up to ₹10,000 available to eligible account holders after satisfactory account operation.',
        'Direct Benefit Transfer (DBT) of government subsidies directly into the bank account.',
      ],
      kn: [
        'ಕನಿಷ್ಠ ಶಿಲ್ಕು (Minimum Balance) ಇಲ್ಲದೆ ಮೂಲ ಉಳಿತಾಯ ಬ್ಯಾಂಕ್ ಖಾತೆ ಸೌಲಭ್ಯ.',
        'ಅಪಘಾತ ವಿಮಾ ರಕ್ಷಣೆ ಸಹಿತ ಉಚಿತ RuPay ಡೆಬಿಟ್ ಕಾರ್ಡ್ (ನಿಯಮಗಳಿಗೆ ಅನುಸಾರವಾಗಿ ₹1 ಲಕ್ಷದಿಂದ ₹2 ಲಕ್ಷದವರೆಗೆ).',
        'ಸಮರ್ಪಕ ಖಾತೆ ನಿರ್ವಹಣೆಯ ನಂತರ ಅರ್ಹ ಖಾತೆದಾರರಿಗೆ ₹10,000 ವರೆಗೆ ಓವರ್‌ಡ್ರಾಫ್ಟ್ ಸೌಲಭ್ಯ.',
        'ಸರ್ಕಾರದ ಸಹಾಯಧನಗಳು ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮೆಯಾಗುವ (DBT) ಸೌಲಭ್ಯ.',
      ],
    },
    howToApply: {
      en: 'Visit any nearest public sector bank, regional rural bank, or authorized Business Correspondent (Bank Mitra) with your Aadhaar or valid KYC document.',
      kn: 'ನಿಮ್ಮ ಹತ್ತಿರದ ಸಾರ್ವಜನಿಕ ವಲಯದ ಬ್ಯಾಂಕ್, ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮಿತ್ರ ಕೇಂದ್ರಕ್ಕೆ ಆಧಾರ್ ಅಥವಾ ಮಾನ್ಯ KYC ದಾಖಲೆಯೊಂದಿಗೆ ಭೇಟಿ ನೀಡಿ.',
    },
    officialUrl: 'https://pmjdy.gov.in/',
    officialPortalLabel: 'pmjdy.gov.in',
  },
  {
    id: 'ssy',
    category: 'girl_child',
    name: {
      en: 'Sukanya Samriddhi Yojana (SSY)',
      kn: 'ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ (SSY)',
    },
    shortTag: {
      en: 'Girl Child Education & Future Savings',
      kn: 'ಹೆಣ್ಣು ಮಗುವಿನ ಶಿಕ್ಷಣ ಮತ್ತು ಭವಿಷ್ಯದ ಉಳಿತಾಯ',
    },
    ministry: {
      en: 'Ministry of Finance (Small Savings Scheme)',
      kn: 'ಹಣಕಾಸು ಸಚಿವಾಲಯ (ಸಣ್ಣ ಉಳಿತಾಯ ಯೋಜನೆ)',
    },
    description: {
      en: 'A small deposit savings scheme launched under Beti Bachao Beti Padhao to help families build a dedicated education and future fund for their girl child with government-backed interest.',
      kn: 'ಬೇಟಿ ಬಚಾವೋ ಬೇಟಿ ಪಢಾವೋ ಅಭಿಯಾನದ ಅಡಿಯಲ್ಲಿ ಹೆಣ್ಣು ಮಗುವಿನ ಉನ್ನತ ಶಿಕ್ಷಣ ಮತ್ತು ಭವಿಷ್ಯದ ವೆಚ್ಚಗಳಿಗಾಗಿ ಕುಟುಂಬಗಳು ಸುರಕ್ಷಿತವಾಗಿ ಹಣ ಉಳಿಸಲು ನೆರವಾಗುವ ಸರ್ಕಾರಿ ಉಳಿತಾಯ ಯೋಜನೆಯಾಗಿದೆ.',
    },
    eligibility: {
      en: [
        'Can be opened by the parent or legal guardian of a girl child who is below 10 years of age at the time of account opening.',
        'Both the guardian and the girl child must be resident Indian citizens.',
        'A maximum of two accounts can be opened in one family (one per girl child), with exceptions permitted in case of twin or triplet girls.',
      ],
      kn: [
        'ಖಾತೆ ತೆರೆಯುವ ಸಮಯದಲ್ಲಿ 10 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ವಯಸ್ಸಿನ ಹೆಣ್ಣು ಮಗುವಿನ ಪೋಷಕರು ಅಥವಾ ಕಾನೂನುಬದ್ಧ ರಕ್ಷಕರು ಖಾತೆ ತೆರೆಯಬಹುದು.',
        'ಪೋಷಕರು ಮತ್ತು ಹೆಣ್ಣು ಮಗು ಇಬ್ಬರೂ ಭಾರತೀಯ ನಿವಾಸಿ ನಾಗರಿಕರಾಗಿರಬೇಕು.',
        'ಒಂದು ಕುಟುಂಬದಲ್ಲಿ ಗರಿಷ್ಠ ಎರಡು ಖಾತೆಗಳನ್ನು ಮಾತ್ರ ತೆರೆಯಬಹುದು (ಅವಳಿ ಅಥವಾ ತ್ರಿವಳಿ ಹೆಣ್ಣು ಮಕ್ಕಳ ಸಂದರ್ಭದಲ್ಲಿ ವಿನಾಯಿತಿ ಇದೆ).',
      ],
    },
    benefits: {
      en: [
        'Attractive sovereign-backed interest rate notified quarterly by the Government of India, compounded annually.',
        'Affordable deposits starting from ₹250 per financial year up to a maximum of ₹1.5 lakh per year.',
        'Tax deduction under Section 80C (old tax regime) and tax-free interest & maturity amount.',
        'Partial withdrawal (up to 50% of previous year balance) allowed once the girl attains 18 years or passes 10th standard for higher education.',
      ],
      kn: [
        'ಭಾರತ ಸರ್ಕಾರದಿಂದ ಪ್ರತಿ ತ್ರೈಮಾಸಿಕಕ್ಕೆ ನಿಗದಿಯಾಗುವ ಆಕರ್ಷಕ ವಾರ್ಷಿಕ ಚಕ್ರಬಡ್ಡಿ ದರ.',
        'ವಾರ್ಷಿಕ ಕನಿಷ್ಠ ₹250 ರಿಂದ ಗರಿಷ್ಠ ₹1.5 ಲಕ್ಷದವರೆಗೆ ಅನುಕೂಲಕ್ಕೆ ತಕ್ಕಂತೆ ಹಣ ಜಮೆ ಮಾಡಬಹುದು.',
        'ಹಳೆಯ ತೆರಿಗೆ ಪದ್ಧತಿಯಲ್ಲಿ ಸೆಕ್ಷನ್ 80C ಅಡಿಯಲ್ಲಿ ತೆರಿಗೆ ವಿನಾಯಿತಿ ಮತ್ತು ಬಡ್ಡಿ-ಪಕ್ವತಾ ಮೊತ್ತಕ್ಕೆ ತೆರಿಗೆ ರಹಿತ ಸೌಲಭ್ಯ.',
        'ಹೆಣ್ಣು ಮಗುವಿಗೆ 18 ವರ್ಷ ತುಂಬಿದ ನಂತರ ಅಥವಾ 10ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣರಾದ ನಂತರ ಉನ್ನತ ಶಿಕ್ಷಣಕ್ಕಾಗಿ ಭಾಗಶಃ ಹಣ ಹಿಂಪಡೆಯುವ ಅವಕಾಶ.',
      ],
    },
    howToApply: {
      en: 'Apply at any India Post office or authorized commercial bank branch with the girl child’s birth certificate, parent ID, and address proof.',
      kn: 'ಹೆಣ್ಣು ಮಗುವಿನ ಜನನ ಪ್ರಮಾಣಪತ್ರ, ಪೋಷಕರ ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ವಿಳಾಸದ ಪುರಾವೆಯೊಂದಿಗೆ ಯಾವುದೇ ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
    },
    officialUrl: 'https://www.nsiindia.gov.in/',
    officialPortalLabel: 'nsiindia.gov.in',
  },
  {
    id: 'apy',
    category: 'pension',
    name: {
      en: 'Atal Pension Yojana (APY)',
      kn: 'ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ (APY)',
    },
    shortTag: {
      en: 'Guaranteed Monthly Pension After Age 60',
      kn: '60 ವರ್ಷದ ನಂತರ ಖಚಿತ ಮಾಸಿಕ ಪಿಂಚಣಿ',
    },
    ministry: {
      en: 'PFRDA & Ministry of Finance',
      kn: 'PFRDA ಮತ್ತು ಹಣಕಾಸು ಸಚಿವಾಲಯ',
    },
    description: {
      en: 'A social security pension scheme focused on encouraging workers, especially in the unorganised sector, to save steadily for old-age income security.',
      kn: 'ವಿಶೇಷವಾಗಿ ಅಸಂಘಟಿತ ವಲಯದ ಕಾರ್ಮಿಕರು ಮತ್ತು ಸಾರ್ವಜನಿಕರು ವೃದ್ಧಾಪ್ಯದಲ್ಲಿ ಆರ್ಥಿಕ ಭದ್ರತೆ ಪಡೆಯಲು ನಿಯಮಿತವಾಗಿ ಉಳಿತಾಯ ಮಾಡುವಂತೆ ಪ್ರೋತ್ಸಾಹಿಸುವ ಸರ್ಕಾರಿ ಪಿಂಚಣಿ ಯೋಜನೆಯಾಗಿದೆ.',
    },
    eligibility: {
      en: [
        'Any citizen of India aged between 18 and 40 years.',
        'Must have an active savings bank account or post office savings bank account.',
        'Effective 1 October 2022, any citizen who is or has been an income-tax payer is not eligible to join APY.',
      ],
      kn: [
        '18 ರಿಂದ 40 ವರ್ಷದೊಳಗಿನ ಯಾವುದೇ ಭಾರತೀಯ ನಾಗರಿಕರು ಸೇರಬಹುದು.',
        'ಸಕ್ರಿಯ ಬ್ಯಾಂಕ್ ಉಳಿತಾಯ ಖಾತೆ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಉಳಿತಾಯ ಖಾತೆಯನ್ನು ಹೊಂದಿರಬೇಕು.',
        'ಅಕ್ಟೋಬರ್ 1, 2022 ರಿಂದ ಜಾರಿಗೆ ಬಂದ ನಿಯಮದಂತೆ, ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರು (Income Tax Payers) ಹೊಸದಾಗಿ APY ಸೇರಲು ಅರ್ಹರಲ್ಲ.',
      ],
    },
    benefits: {
      en: [
        'Guaranteed fixed monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 after attaining 60 years of age.',
        'After the subscriber’s demise, the same pension amount is paid to the spouse.',
        'Upon the demise of both subscriber and spouse, the accumulated pension corpus is returned to the nominee.',
        'Flexible contribution frequency: monthly, quarterly, or half-yearly auto-debit.',
      ],
      kn: [
        '60 ವರ್ಷ ವಯಸ್ಸಿನ ನಂತರ ತಿಂಗಳಿಗೆ ₹1,000, ₹2,000, ₹3,000, ₹4,000 ಅಥವಾ ₹5,000 ಖಚಿತ ಮಾಸಿಕ ಪಿಂಚಣಿ.',
        'ಚಂದಾದಾರರ ನಿಧನದ ನಂತರ ಅದೇ ಪಿಂಚಣಿ ಮೊತ್ತವನ್ನು ಅವರ ಸಂಗಾತಿಗೆ ನೀಡಲಾಗುತ್ತದೆ.',
        'ಚಂದಾದಾರರು ಮತ್ತು ಸಂಗಾತಿ ಇಬ್ಬರ ನಿಧನದ ನಂತರ ಸಂಗ್ರಹವಾದ ಪಿಂಚಣಿ ನಿಧಿಯನ್ನು ನಾಮಿನಿಗೆ ಹಿಂತಿರುಗಿಸಲಾಗುತ್ತದೆ.',
        'ಮಾಸಿಕ, ತ್ರೈಮಾಸಿಕ ಅಥವಾ ಅರ್ಧವಾರ್ಷಿಕವಾಗಿ ಆಟೋ-ಡೆಬಿಟ್ ಮೂಲಕ ಪಾವತಿಸುವ ಸೌಲಭ್ಯ.',
      ],
    },
    howToApply: {
      en: 'Visit the bank or post office where you hold a savings account (or use net banking / mobile banking APY enrollment) and submit the APY registration form.',
      kn: 'ನಿಮ್ಮ ಉಳಿತಾಯ ಖಾತೆ ಇರುವ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡಿ (ಅಥವಾ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಮೂಲಕ) APY ನೋಂದಣಿ ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಿ.',
    },
    officialUrl: 'https://www.jansuraksha.gov.in/',
    officialPortalLabel: 'jansuraksha.gov.in',
  },
  {
    id: 'mudra',
    category: 'business',
    name: {
      en: 'PM Mudra Yojana (PMMY)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಮುದ್ರಾ ಯೋಜನೆ (PMMY)',
    },
    shortTag: {
      en: 'Collateral-Free Loans for Small Businesses',
      kn: 'ಸಣ್ಣ ಉದ್ಯಮಗಳಿಗೆ ಜಾಮೀನು ರಹಿತ ಸಾಲ',
    },
    ministry: {
      en: 'Ministry of Finance / MUDRA Ltd.',
      kn: 'ಹಣಕಾಸು ಸಚಿವಾಲಯ / ಮುದ್ರಾ ಲಿಮಿಟೆಡ್',
    },
    description: {
      en: 'Pradhan Mantri MUDRA Yojana provides institutional credit to micro and small non-corporate, non-farm income-generating enterprises across manufacturing, trading, and service sectors.',
      kn: 'ಉತ್ಪಾದನೆ, ವ್ಯಾಪಾರ ಮತ್ತು ಸೇವಾ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಸಣ್ಣ ಮತ್ತು ಸೂಕ್ಷ್ಮ ಕೃಷಿಯೇತರ ಉದ್ಯಮಗಳನ್ನು ಪ್ರಾರಂಭಿಸಲು ಅಥವಾ ವಿಸ್ತರಿಸಲು ಬ್ಯಾಂಕ್ ಸಾಲ ಒದಗಿಸುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆಯಾಗಿದೆ.',
    },
    eligibility: {
      en: [
        'Any Indian citizen who has a business plan for a non-farm sector income-generating activity (manufacturing, processing, trading, or services; allied agricultural activities like dairy/poultry are also covered under scheme guidelines).',
        'Applicant must not be a defaulter to any bank or financial institution and must have a satisfactory credit track record.',
        'Credit need should fall within the prescribed MUDRA loan categories.',
      ],
      kn: [
        'ಕೃಷಿಯೇತರ ಆದಾಯ ತರುವ ಉದ್ಯಮ (ಉತ್ಪಾದನೆ, ವ್ಯಾಪಾರ, ಸೇವೆ ಅಥವಾ ಹೈನುಗಾರಿಕೆ/ಕೋಳಿ ಸಾಕಾಣಿಕೆಯಂತಹ ಪೂರಕ ಚಟುವಟಿಕೆಗಳು) ಆರಂಭಿಸಲು ಅಥವಾ ನಡೆಸಲು ಯೋಜನೆ ಹೊಂದಿರುವ ಯಾವುದೇ ಭಾರತೀಯ ನಾಗರಿಕರು ಅರ್ಹರು.',
        'ಅರ್ಜಿದಾರರು ಯಾವುದೇ ಬ್ಯಾಂಕ್ ಅಥವಾ ಹಣಕಾಸು ಸಂಸ್ಥೆಯಲ್ಲಿ ಸಾಲ ಸುಸ್ತಿದಾರರಾಗಿರಬಾರದು.',
        'ಸಾಲದ ಅಗತ್ಯವು ನಿಗದಿತ ಮುದ್ರಾ ಸಾಲದ ಮಿತಿಗಳ ಒಳಗೆ ಇರಬೇಕು.',
      ],
    },
    benefits: {
      en: [
        'No collateral or third-party guarantee required for MUDRA loans.',
        'Categorized stages to match business size: Shishu (up to ₹50,000), Kishore (above ₹50,000 up to ₹5 lakh), and Tarun (above ₹5 lakh up to ₹10 lakh; Tarun Plus up to ₹20 lakh for repeat borrowers who repaid earlier Tarun loans).',
        'Available through Commercial Banks, RRBs, Small Finance Banks, Cooperative Banks, MFIs, and NBFCs.',
      ],
      kn: [
        'ಮುದ್ರಾ ಸಾಲಗಳಿಗೆ ಯಾವುದೇ ಆಸ್ತಿ ಅಡಮಾನ (Collateral) ಅಥವಾ ಜಾಮೀನಿನ ಅಗತ್ಯವಿಲ್ಲ.',
        'ವ್ಯಾಪಾರದ ಗಾತ್ರಕ್ಕೆ ಅನುಗುಣವಾಗಿ ವರ್ಗಗಳು: ಶಿಶು (₹50,000 ವರೆಗೆ), ಕಿಶೋರ್ (₹50,000 ದಿಂದ ₹5 ಲಕ್ಷದವರೆಗೆ), ಮತ್ತು ತರುಣ್ (₹5 ಲಕ್ಷದಿಂದ ₹10 ಲಕ್ಷದವರೆಗೆ).',
        'ಸಾರ್ವಜನಿಕ/ಖಾಸಗಿ ಬ್ಯಾಂಕ್‌ಗಳು, ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್‌ಗಳು, ಸಹಕಾರಿ ಬ್ಯಾಂಕ್‌ಗಳು ಮತ್ತು NBFC ಗಳ ಮೂಲಕ ಲಭ್ಯ.',
      ],
    },
    howToApply: {
      en: 'Prepare a simple business project report and apply at a nearby participating bank branch or online via the JanSamarth national credit portal.',
      kn: 'ಸರಳ ವ್ಯವಹಾರ ಯೋಜನಾ ವರದಿಯೊಂದಿಗೆ ಹತ್ತಿರದ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಅಥವಾ JanSamarth ರಾಷ್ಟ್ರೀಯ ಪೋರ್ಟಲ್ ಮೂಲಕ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
    },
    officialUrl: 'https://www.mudra.org.in/',
    officialPortalLabel: 'mudra.org.in',
  },
  {
    id: 'ppf',
    category: 'tax_savings',
    name: {
      en: 'Public Provident Fund (PPF)',
      kn: 'ಸಾರ್ವಜನಿಕ ಭವಿಷ್ಯ ನಿಧಿ (PPF)',
    },
    shortTag: {
      en: '15-Year Sovereign Long-Term Savings',
      kn: '15 ವರ್ಷಗಳ ಸರ್ಕಾರಿ ಭದ್ರತೆಯ ದೀರ್ಘಾವಧಿ ಉಳಿತಾಯ',
    },
    ministry: {
      en: 'Ministry of Finance (Government of India)',
      kn: 'ಹಣಕಾಸು ಸಚಿವಾಲಯ (ಭಾರತ ಸರ್ಕಾರ)',
    },
    description: {
      en: 'A popular, low-risk long-term savings and investment scheme backed by the Government of India, ideal for building a retirement or family corpus over a 15-year maturity period.',
      kn: '15 ವರ್ಷಗಳ ಅವಧಿಯಲ್ಲಿ ನಿವೃತ್ತಿ ನಿಧಿ ಅಥವಾ ಕುಟುಂಬದ ಭದ್ರತಾ ನಿಧಿಯನ್ನು ಕಟ್ಟಲು ಸೂಕ್ತವಾದ ಭಾರತ ಸರ್ಕಾರದ ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತ ದೀರ್ಘಾವಧಿ ಉಳಿತಾಯ ಯೋಜನೆಯಾಗಿದೆ.',
    },
    eligibility: {
      en: [
        'Any resident Indian citizen can open one PPF account in their own name.',
        'A parent or legal guardian can also open one PPF account on behalf of a minor child.',
        'Non-Resident Indians (NRIs) are not eligible to open a new PPF account (Hindu Undivided Families are also not eligible to open new accounts).',
      ],
      kn: [
        'ಯಾವುದೇ ಭಾರತೀಯ ನಿವಾಸಿ ನಾಗರಿಕರು ತಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಒಂದು PPF ಖಾತೆಯನ್ನು ತೆರೆಯಬಹುದು.',
        'ಪೋಷಕರು ಅಥವಾ ಕಾನೂನುಬದ್ಧ ರಕ್ಷಕರು ಅಪ್ರಾಪ್ತ ಮಗುವಿನ ಹೆಸರಿನಲ್ಲಿಯೂ ಒಂದು PPF ಖಾತೆಯನ್ನು ತೆರೆಯಬಹುದು.',
        'ಅನಿವಾಸಿ ಭಾರತೀಯರು (NRI) ಹೊಸ PPF ಖಾತೆಯನ್ನು ತೆರೆಯಲು ಅರ್ಹರಲ್ಲ.',
      ],
    },
    benefits: {
      en: [
        '100% sovereign guarantee on principal and interest.',
        'Flexible annual contribution between ₹500 and ₹1.5 lakh per financial year (in lump sum or instalments).',
        'Tax deduction benefits under Section 80C (old tax regime) and tax-free interest & maturity proceeds.',
        'Loan facility available from the 3rd to 6th financial year, and partial withdrawals permitted from the 7th financial year onwards.',
      ],
      kn: [
        'ಅಸಲು ಮತ್ತು ಬಡ್ಡಿಗೆ ಭಾರತ ಸರ್ಕಾರದ 100% ಭದ್ರತೆ.',
        'ವಾರ್ಷಿಕ ₹500 ರಿಂದ ₹1.5 ಲಕ್ಷದವರೆಗೆ ಅನುಕೂಲಕ್ಕೆ ತಕ್ಕಂತೆ ಒಟ್ಟಿಗೆ ಅಥವಾ ಕಂತುಗಳಲ್ಲಿ ಹಣ ಜಮೆ ಮಾಡಬಹುದು.',
        'ಹಳೆಯ ತೆರಿಗೆ ಪದ್ಧತಿಯಲ್ಲಿ ಸೆಕ್ಷನ್ 80C ಅಡಿಯಲ್ಲಿ ತೆರಿಗೆ ವಿನಾಯಿತಿ ಮತ್ತು ಸಂಪೂರ್ಣ ತೆರಿಗೆ-ರಹಿತ ಬಡ್ಡಿ.',
        '3ನೇ ಹಣಕಾಸು ವರ್ಷದಿಂದ ಸಾಲ ಸೌಲಭ್ಯ ಹಾಗೂ 7ನೇ ಹಣಕಾಸು ವರ್ಷದಿಂದ ಭಾಗಶಃ ಹಣ ಹಿಂಪಡೆಯುವ ಅವಕಾಶ.',
      ],
    },
    howToApply: {
      en: 'Open a PPF account at any Head Post Office, authorized public/private sector bank branch, or through your bank’s net banking portal.',
      kn: 'ಯಾವುದೇ ಪ್ರಧಾನ ಅಂಚೆ ಕಚೇರಿ, ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಶಾಖೆ ಅಥವಾ ನಿಮ್ಮ ಬ್ಯಾಂಕಿನ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಪೋರ್ಟಲ್ ಮೂಲಕ PPF ಖಾತೆ ತೆರೆಯಿರಿ.',
    },
    officialUrl: 'https://www.nsiindia.gov.in/',
    officialPortalLabel: 'nsiindia.gov.in',
  },
];
