/**
 * Centralized constants for the application
 * All hardcoded values should be defined here
 */

export const APP_CONFIG = {
  NAME: 'Jana Seva Kendra',
  SHORT_NAME: 'JSK',
  TAGLINE: 'Total Digital Service Solutions In Your Hand',
  HELPLINE: '+91-7008605338',
  ADDRESS: 'Gadagadia Chhak, Balasore, Odisha, Pin-756003',
  EMAIL: 'info@janasevakendra.in',
  WHATSAPP: '+91-7008605338',
  OPERATING_HOURS: '365 Days Open: 7 x 24 Hrs Service',
};

export const COMPANY_PROFILE = {
  DISPLAY_NAME: APP_CONFIG.NAME,
  SHORT_NAME: APP_CONFIG.SHORT_NAME,
  HERO_TITLE: `Welcome to ${APP_CONFIG.NAME}`,
  HERO_DESCRIPTION:
    'We provide trusted end-to-end digital services for citizens and businesses, from registrations and returns to utility payments and document support.',
  ABOUT_HEADING: `About ${APP_CONFIG.NAME}`,
  ABOUT_INTRO: `${APP_CONFIG.NAME} works to bridge the digital divide between urban and rural India by making essential online services accessible, simple, and reliable for everyone.`,
};

export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  SERVICES: '/services',
  CONTACT: '/contact',
  SERVICE_DETAIL: '/services/:serviceId',
};

export const NAVIGATION_ITEMS = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'About', path: ROUTES.ABOUT },
  { label: 'Services', path: ROUTES.SERVICES },
  { label: 'Contact', path: ROUTES.CONTACT },
];

export const SOCIAL_LINKS = {
  WHATSAPP: `https://wa.me/${APP_CONFIG.WHATSAPP.replace(/[^0-9]/g, '')}`,
  YOUTUBE: 'https://www.youtube.com/@janasevakendra',
  FACEBOOK: 'https://www.facebook.com/janasevakendra',
};

export const ERROR_MESSAGES = {
  SERVICE_NOT_FOUND: 'Service not found. Please check the service ID.',
  NETWORK_ERROR: 'Network error occurred. Please try again later.',
  GENERIC_ERROR: 'An error occurred. Please try again later.',
};

export const SUCCESS_MESSAGES = {
  FORM_SUBMITTED: 'Thank you for contacting us. We will get back to you soon.',
};

