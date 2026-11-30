const BASE_API_URL = import.meta.env.PUBLIC_API_URL || 'https://api.proworker.co/api';
const WEBSITE_API_URL = `${BASE_API_URL.replace(/\/$/, '')}/v1/website`;

const parseJson = async (response) => {
  try {
    return await response.json();
  } catch {
    return {};
  }
};

/**
 * POST JSON to a public website endpoint (no auth).
 * Resolves with the parsed body. Throws an Error with a user-facing message on failure.
 */
export async function postWebsiteJson(path, body, fallbackError) {
  let response;

  try {
    response = await fetch(`${WEBSITE_API_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.');
  }

  const data = await parseJson(response);

  if (!response.ok || data?.success === false) {
    throw new Error(data?.message || fallbackError || 'Something went wrong. Please try again.');
  }

  return data;
}
