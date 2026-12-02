const RECEIVER_EMAIL = 'info@jaikisaansolar.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECEIVER_EMAIL}`;

export interface InquiryPayload {
  subject: string;
  sourcePage: string;
  name?: string;
  email?: string;
  phone?: string;
  city?: string;
  hub?: string;
  category?: string;
  goal?: string;
  monthlyBill?: string;
  details?: string;
  [key: string]: string | undefined;
}

/**
 * Sends form inquiries directly to Jai Kisaan Solar's inbox via FormSubmit (free client-side mail gateway).
 */
export async function submitInquiryToEmail(payload: InquiryPayload): Promise<void> {
  const { subject, sourcePage, ...fields } = payload;

  const body: Record<string, string> = {
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    sourcePage,
  };

  if (fields.email) {
    body._replyto = fields.email;
  }

  for (const [key, value] of Object.entries(fields)) {
    if (value !== undefined && value !== '') {
      body[key] = value;
    }
  }

  const response = await fetch(FORMSUBMIT_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Mail service returned status ${response.status}`);
  }

  const data = (await response.json()) as { success?: string | boolean; message?: string };
  if (data.success === false || data.success === 'false') {
    throw new Error(data.message || 'Unable to dispatch inquiry email.');
  }
}
