import type { ContactContent } from '@/types/content';

export const contactContent: ContactContent = {
  intro: {
    eyebrow: 'Contact Us',
    title: 'Let us discuss your pharmaceutical trade requirements',
    description:
      'Share your business inquiry through the form below, or reach our team directly by email or WhatsApp. We review inquiries from distributors, wholesalers, manufacturers, and international suppliers.',
  },
  detailsTitle: 'Contact details',
  detailsDescription:
    'Use the options below for direct contact, or send a detailed inquiry through the form. We will respond with the appropriate next step.',
  pendingContactMessage:
    'Direct email and WhatsApp details are being finalised. Please use the business inquiry form and we will respond to your business email.',
  formTitle: 'Business inquiry form',
  formDescription:
    'Tell us about your company, the products you are interested in, and how you would like to work together.',
  requiredNote: 'Fields marked with * are required. Phone number is optional.',
  privacyNote:
    'Your details are used only to review and respond to this business inquiry. They are not published or shared for unrelated purposes.',
  submitLabel: 'Send business inquiry',
  submittingLabel: 'Sending inquiry...',
  validationSummaryTitle: 'Please correct the following fields',
  genericError: 'We could not process your inquiry. Please try again, or reach us directly by email or WhatsApp.',
  networkError:
    'We could not reach the server. Please check your connection and try again, or reach us directly by email or WhatsApp.',
  rejectedFallback:
    'We could not process this submission. Please refresh the page and try again, or contact us by email or WhatsApp.',
  deliveryFailureTitle: 'Your inquiry could not be sent',
  successTitle: 'Thank you. Your business inquiry has been received.',
  successNextSteps:
    'Our team will review your message and respond to your business email with the appropriate next step. If your matter is urgent, you can also reach us using the contact details on this page.',
  unavailableTitle: 'Online inquiry form temporarily unavailable',
  unavailableMessage:
    'The inquiry form cannot accept submissions right now. Please reach us using the contact details on this page.',
};
