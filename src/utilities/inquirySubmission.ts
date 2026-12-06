import { COMPANY_INFO } from './servicesData';

export interface ProjectInquiryPayload {
  fullName: string;
  businessEmail: string;
  phoneNumber: string;
  companyName: string;
  serviceInterestedIn: string;
  projectBudget: string;
  projectDetails: string;
}

export type InquirySubmissionResult =
  | { status: 'delivered' }
  | { status: 'backend_not_configured'; mailtoHref: string; formattedBody: string }
  | { status: 'error'; message: string };

/**
 * Form integration point for future email or CRM backend delivery.
 * Configure VITE_INQUIRY_ENDPOINT in environment variables to enable direct POST submission.
 */
export async function submitProjectInquiry(
  payload: ProjectInquiryPayload
): Promise<InquirySubmissionResult> {
  const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT?.trim();

  const formattedBody = [
    `Full Name: ${payload.fullName}`,
    `Business Email: ${payload.businessEmail}`,
    `Phone Number: ${payload.phoneNumber}`,
    `Company Name: ${payload.companyName || 'Not provided'}`,
    `Service Interested In: ${payload.serviceInterestedIn}`,
    `Project Budget: ${payload.projectBudget || 'Not specified'}`,
    '',
    'Project Details / Message:',
    payload.projectDetails,
  ].join('\n');

  const subject = encodeURIComponent(
    `Project Inquiry: ${payload.serviceInterestedIn} – ${payload.fullName}`
  );
  const body = encodeURIComponent(formattedBody);
  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;

  if (!endpoint) {
    return {
      status: 'backend_not_configured',
      mailtoHref,
      formattedBody,
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
        source: COMPANY_INFO.domain,
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: `Inquiry endpoint returned status ${response.status}. Please email ${COMPANY_INFO.email} directly.`,
      };
    }

    return { status: 'delivered' };
  } catch {
    return {
      status: 'error',
      message: `Unable to reach the inquiry service. Please email ${COMPANY_INFO.email} directly.`,
    };
  }
}
