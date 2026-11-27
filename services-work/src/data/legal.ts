import { SITE } from './site';

/**
 * LEGAL CONTENT: approved text only.
 *
 * The original Terms & Conditions and Privacy Policy (danikaplumbing.com/terms-conditions/ and /privacy-policy/)
 * were NOT available to the redesign team, so their wording is not reproduced and nothing has been written in their place.
 * The only approved legal wording already on this site is the form-consent notice shown under every contact form;
 * it is reused here word for word.
 *
 * To publish the full documents: set `status` to 'approved' and paste the approved text into `terms.sections` /
 * `privacy.sections` (heading + paragraphs). While `status` is 'pending', each page shows the approved consent notice,
 * a plain description of what the site's forms collect, and how to reach the office.
 */
export const LEGAL = {
  status: 'pending' as 'pending' | 'approved',
  updated: null as string | null,
  /** Verbatim from the contact forms (QuoteForm / QuickRequest). */
  consentNotice: [
    'Once you submit our form, we may reach out to you via phone, email, or text to communicate service details, which you can opt out of at any time.',
    'This form consent is not a condition of purchase. Message/data rates apply.',
  ],
  terms: { sections: [] as { heading: string; paragraphs: string[] }[] },
  privacy: { sections: [] as { heading: string; paragraphs: string[] }[] },
  /** What the website's forms actually ask for (see QuoteForm / QuickRequest). A description of the form, not a policy. */
  formFields: ['First and last name', 'Phone number', 'Email address', 'ZIP code (optional)', 'The services you are asking about and your message', 'Preferred contact method, and a preferred date and time for scheduling requests (optional)'],
  contact: { phone: SITE.phone, phoneHref: SITE.phoneHref, email: SITE.email },
} as const;
