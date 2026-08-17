export interface ContactInquiry {
  name: string;
  email: string;
  message: string;
  destination?: string;
  timing?: string;
  packageName?: string;
  source?: string;
}

/**
 * Sends an inquiry to the same shared API endpoint the website uses
 * (POST /api/contact on the api-server artifact).
 */
export async function submitContactInquiry(inquiry: ContactInquiry): Promise<void> {
  const domain = process.env.EXPO_PUBLIC_DOMAIN;
  if (!domain) {
    throw new Error('The inquiry service is not configured. Please try again later.');
  }

  let response: Response;
  try {
    response = await fetch(`https://${domain}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiry),
    });
  } catch {
    throw new Error('We could not reach the inquiry service. Please check your connection and try again.');
  }

  let payload: unknown = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  const ok =
    response.ok &&
    typeof payload === 'object' &&
    payload !== null &&
    (payload as { ok?: boolean }).ok === true;

  if (!ok) {
    const message =
      typeof payload === 'object' && payload !== null && typeof (payload as { error?: string }).error === 'string'
        ? (payload as { error: string }).error
        : 'Something went wrong. Please try again shortly.';
    throw new Error(message);
  }
}
