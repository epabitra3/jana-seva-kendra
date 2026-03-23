/**
 * Centralized services configuration
 * Contains all service details, required documents, and information
 */

export const SERVICES = {
  gst_registration: {
    id: 'gst_registration',
    title: 'GST Registration',
    category: 'GST',
    description: 'Get your business registered under GST with our expert assistance. Fast and hassle-free registration process.',
    icon: '📋',
    documents: [
      'PAN Card of the business/proprietor',
      'Aadhaar Card of the proprietor/partners/directors',
      'Proof of business registration (if applicable)',
      'Bank account statement or cancelled cheque',
      'Address proof of business place',
      'Digital signature certificate (if required)',
      'Photographs of proprietor/partners/directors',
      'Authorization letter (if applying through authorized person)',
    ],
    information: {
      process: [
        'Fill out the GST registration application form',
        'Submit required documents',
        'Verification by GST department',
        'Receive GSTIN (GST Identification Number)',
      ],
      benefits: [
        'Legal recognition as a GST registered business',
        'Ability to collect GST from customers',
        'Input tax credit benefits',
        'Access to government tenders',
      ],
      timeline: '7-15 working days',
      fees: 'Contact us for pricing details',
    },
  },
  gst_returns: {
    id: 'gst_returns',
    title: 'GST Returns',
    category: 'GST',
    description: 'File your GST returns accurately and on time. We ensure compliance with all GST regulations.',
    icon: '📊',
    documents: [
      'GSTIN (GST Identification Number)',
      'Sales invoices and purchase invoices',
      'Bank statements',
      'Previous GST return files (if any)',
      'E-way bills (if applicable)',
    ],
    information: {
      process: [
        'Collect all invoices and documents',
        'Prepare GST return forms',
        'File returns online through GST portal',
        'Receive acknowledgment',
      ],
      benefits: [
        'Avoid penalties and late fees',
        'Maintain compliance with GST laws',
        'Claim input tax credit',
        'Smooth business operations',
      ],
      timeline: '2-5 working days',
      fees: 'Contact us for pricing details',
    },
  },
  gst_cancellation: {
    id: 'gst_cancellation',
    title: 'GST Cancellation',
    category: 'GST',
    description: 'Cancel your GST registration when no longer required. We handle the complete cancellation process.',
    icon: '❌',
    documents: [
      'GSTIN certificate',
      'Final GST return',
      'Bank account closure proof (if applicable)',
      'Business closure certificate (if applicable)',
      'Authorization letter',
    ],
    information: {
      process: [
        'File final GST return',
        'Submit cancellation application',
        'Clear all pending dues',
        'Receive cancellation certificate',
      ],
      benefits: [
        'Legal closure of GST registration',
        'No further compliance requirements',
        'Avoid penalties for non-filing',
      ],
      timeline: '15-30 working days',
      fees: 'Contact us for pricing details',
    },
  },
  mobile_recharge: {
    id: 'mobile_recharge',
    title: 'Mobile Recharge',
    category: 'Recharge',
    description: 'Recharge your mobile phone instantly. All networks supported with attractive cashback offers.',
    icon: '📱',
    documents: [
      'Mobile number',
      'Recharge amount',
    ],
    information: {
      process: [
        'Enter mobile number',
        'Select recharge plan',
        'Make payment',
        'Instant recharge confirmation',
      ],
      benefits: [
        'Instant recharge',
        'All networks supported',
        'Attractive cashback offers',
        '24/7 service availability',
      ],
      timeline: 'Instant',
      fees: 'No additional charges',
    },
  },
  dth_recharge: {
    id: 'dth_recharge',
    title: 'DTH Recharge',
    category: 'Recharge',
    description: 'Recharge your DTH connection online. All major DTH providers supported.',
    icon: '📺',
    documents: [
      'DTH subscriber ID',
      'Recharge amount',
    ],
    information: {
      process: [
        'Enter DTH subscriber ID',
        'Select recharge plan',
        'Make payment',
        'Instant activation',
      ],
      benefits: [
        'All DTH providers supported',
        'Instant activation',
        'Best recharge plans',
        '24/7 service',
      ],
      timeline: 'Instant',
      fees: 'No additional charges',
    },
  },
  life_insurance: {
    id: 'life_insurance',
    title: 'Life Insurance',
    category: 'Insurance',
    description: 'Secure your family\'s future with comprehensive life insurance plans. LIC and other leading insurers.',
    icon: '🛡️',
    documents: [
      'Identity proof (Aadhaar/PAN/Voter ID)',
      'Address proof',
      'Age proof (Birth certificate/School certificate)',
      'Income proof (Salary slip/ITR)',
      'Medical reports (if required)',
      'Bank account details',
      'Passport size photographs',
    ],
    information: {
      process: [
        'Choose insurance plan',
        'Fill application form',
        'Submit documents',
        'Medical examination (if required)',
        'Policy issuance',
      ],
      benefits: [
        'Financial security for family',
        'Tax benefits under Section 80C',
        'Loan facility against policy',
        'Maturity benefits',
      ],
      timeline: '15-30 working days',
      fees: 'Premium as per plan selected',
    },
  },
  health_insurance: {
    id: 'health_insurance',
    title: 'Health Insurance',
    category: 'Insurance',
    description: 'Protect yourself and your family with comprehensive health insurance coverage.',
    icon: '🏥',
    documents: [
      'Identity proof',
      'Address proof',
      'Age proof',
      'Medical history',
      'Previous insurance details (if any)',
      'Bank account details',
      'Photographs',
    ],
    information: {
      process: [
        'Select health insurance plan',
        'Fill application form',
        'Submit documents',
        'Medical check-up (if required)',
        'Policy activation',
      ],
      benefits: [
        'Cashless hospitalization',
        'Coverage for pre and post hospitalization',
        'Tax benefits under Section 80D',
        'Family coverage options',
      ],
      timeline: '10-20 working days',
      fees: 'Premium as per plan selected',
    },
  },
  train_ticket: {
    id: 'train_ticket',
    title: 'Train Ticket Booking',
    category: 'Ticket',
    description: 'Book your train tickets easily. IRCTC authorized agent with best discounts.',
    icon: '🚂',
    documents: [
      'Passenger details (Name, Age, Gender)',
      'ID proof (Aadhaar/PAN/Driving License)',
      'Journey details (Source, Destination, Date)',
      'Payment method',
    ],
    information: {
      process: [
        'Enter journey details',
        'Select train and class',
        'Enter passenger details',
        'Make payment',
        'Receive ticket confirmation',
      ],
      benefits: [
        'IRCTC authorized agent',
        'Up to 15% discount for new agents',
        'Instant ticket booking',
        'PNR status tracking',
      ],
      timeline: 'Instant',
      fees: 'Service charges may apply',
    },
  },
  air_ticket: {
    id: 'air_ticket',
    title: 'Air Ticket Booking',
    category: 'Ticket',
    description: 'Book domestic and international flight tickets at best prices.',
    icon: '✈️',
    documents: [
      'Passenger details (Name, Age, Gender)',
      'Passport (for international travel)',
      'Visa (if required)',
      'Journey details',
      'Payment method',
    ],
    information: {
      process: [
        'Enter travel details',
        'Select flight',
        'Enter passenger information',
        'Make payment',
        'Receive e-ticket',
      ],
      benefits: [
        'Best price guarantee',
        'All airlines supported',
        '24/7 booking service',
        'Cancellation and refund assistance',
      ],
      timeline: 'Instant',
      fees: 'Service charges may apply',
    },
  },
  income_tax_return: {
    id: 'income_tax_return',
    title: 'Income Tax Return',
    category: 'Tax',
    description: 'File your income tax returns accurately and on time. Expert assistance for all ITR forms.',
    icon: '💰',
    documents: [
      'PAN Card',
      'Aadhaar Card',
      'Form 16 (if salaried)',
      'Bank statements',
      'Investment proofs (FD, PPF, ELSS, etc.)',
      'Rent receipts (if applicable)',
      'Previous year ITR (if any)',
      'TDS certificates',
    ],
    information: {
      process: [
        'Collect all financial documents',
        'Calculate taxable income',
        'Fill appropriate ITR form',
        'E-verify and submit',
        'Receive acknowledgment',
      ],
      benefits: [
        'Avoid penalties',
        'Claim tax refunds',
        'Maintain compliance',
        'Expert guidance',
      ],
      timeline: '3-7 working days',
      fees: 'Contact us for pricing details',
    },
  },
  pan_card: {
    id: 'pan_card',
    title: 'PAN Card',
    category: 'Documents',
    description: 'Apply for new PAN card or make corrections. Fast and reliable service.',
    icon: '🆔',
    documents: [
      'Identity proof (Aadhaar/Voter ID/Driving License)',
      'Address proof',
      'Date of birth proof',
      'Passport size photograph',
      'Form 49A (for Indian citizens) or Form 49AA (for foreign citizens)',
    ],
    information: {
      process: [
        'Fill PAN application form',
        'Submit documents',
        'Pay application fee',
        'Verification by IT department',
        'Receive PAN card',
      ],
      benefits: [
        'Required for financial transactions',
        'Mandatory for ITR filing',
        'Identity proof',
        'Quick processing',
      ],
      timeline: '15-20 working days',
      fees: 'Contact us for pricing details',
    },
  },
  voter_id: {
    id: 'voter_id',
    title: 'Voter ID Card',
    category: 'Documents',
    description: 'Apply for new Voter ID card or make corrections. Support for all voter ID services.',
    icon: '🗳️',
    documents: [
      'Identity proof',
      'Address proof',
      'Age proof',
      'Passport size photograph',
      'Form 6 (for new registration)',
      'Form 8 (for correction)',
    ],
    information: {
      process: [
        'Fill application form',
        'Submit documents',
        'Verification by election office',
        'Receive Voter ID card',
      ],
      benefits: [
        'Right to vote',
        'Identity proof',
        'Address proof',
        'Free service',
      ],
      timeline: '30-45 working days',
      fees: 'Free of cost',
    },
  },
  passport: {
    id: 'passport',
    title: 'Passport Seva',
    category: 'Documents',
    description: 'Apply for new passport or renewal. Complete passport services with expert guidance.',
    icon: '📘',
    documents: [
      'Identity proof',
      'Address proof',
      'Date of birth proof',
      'Educational certificates',
      'Passport size photographs',
      'Previous passport (for renewal)',
      'Police verification documents',
    ],
    information: {
      process: [
        'Fill online application',
        'Book appointment',
        'Submit documents at PSK',
        'Police verification',
        'Receive passport',
      ],
      benefits: [
        'International travel document',
        'Identity proof',
        'Expert assistance',
        'Fast processing',
      ],
      timeline: '30-60 working days',
      fees: 'As per government rates',
    },
  },
  electricity_bill: {
    id: 'electricity_bill',
    title: 'Electricity Bill Payment',
    category: 'Utilities',
    description: 'Pay your electricity bills online instantly. All electricity boards supported.',
    icon: '⚡',
    documents: [
      'Consumer number',
      'Bill amount',
    ],
    information: {
      process: [
        'Enter consumer number',
        'View bill details',
        'Make payment',
        'Receive payment confirmation',
      ],
      benefits: [
        'Instant payment',
        'All electricity boards',
        '24/7 service',
        'No late fees',
      ],
      timeline: 'Instant',
      fees: 'No additional charges',
    },
  },
  money_transfer: {
    id: 'money_transfer',
    title: 'Money Transfer',
    category: 'Financial',
    description: 'Transfer money safely and securely. Multiple transfer options available.',
    icon: '💸',
    documents: [
      'Beneficiary details',
      'Bank account details',
      'Amount to transfer',
      'ID proof (for large amounts)',
    ],
    information: {
      process: [
        'Enter beneficiary details',
        'Enter transfer amount',
        'Verify details',
        'Complete transaction',
        'Receive confirmation',
      ],
      benefits: [
        'Secure transactions',
        'Multiple transfer modes',
        'Instant transfer',
        '24/7 availability',
      ],
      timeline: 'Instant to 24 hours',
      fees: 'As per transfer mode',
    },
  },
  digital_signature: {
    id: 'digital_signature',
    title: 'Digital Signature',
    category: 'Documents',
    description: 'Get your digital signature certificate for online document signing and e-filing.',
    icon: '✍️',
    documents: [
      'Identity proof',
      'Address proof',
      'Passport size photograph',
      'PAN Card',
      'Email ID',
      'Mobile number',
    ],
    information: {
      process: [
        'Fill application form',
        'Submit documents',
        'Identity verification',
        'Receive DSC',
        'Install certificate',
      ],
      benefits: [
        'Secure online transactions',
        'E-filing of documents',
        'Legally valid signature',
        'Time-saving',
      ],
      timeline: '3-5 working days',
      fees: 'Contact us for pricing details',
    },
  },
  aeps: {
    id: 'aeps',
    title: 'AEPS (Aadhaar Enabled Payment System)',
    category: 'Financial',
    description: 'Cash withdrawal, deposit, and balance enquiry using Aadhaar. Secure and convenient banking.',
    icon: '🏦',
    documents: [
      'Aadhaar number',
      'Bank account linked with Aadhaar',
      'Biometric authentication',
    ],
    information: {
      process: [
        'Enter Aadhaar number',
        'Select bank',
        'Biometric authentication',
        'Select transaction type',
        'Complete transaction',
      ],
      benefits: [
        'No need for card or PIN',
        'Secure biometric authentication',
        'Multiple banking services',
        'Available 24/7',
      ],
      timeline: 'Instant',
      fees: 'As per bank charges',
    },
  },
};

/**
 * Get all services grouped by category
 */
export const getServicesByCategory = () => {
  const categories = {};
  Object.values(SERVICES).forEach(service => {
    if (!categories[service.category]) {
      categories[service.category] = [];
    }
    categories[service.category].push(service);
  });
  return categories;
};

/**
 * Get service by ID
 */
export const getServiceById = (serviceId) => {
  return SERVICES[serviceId] || null;
};

/**
 * Get all services as array
 */
export const getAllServices = () => {
  return Object.values(SERVICES);
};

