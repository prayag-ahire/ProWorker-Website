import { postWebsiteJson } from './websiteApi';

/**
 * Send feedback (email + message) to ProWorker.
 * Throws an Error with a user-facing message on failure.
 */
export async function submitFeedback({ email, message, source = 'global_home' }) {
  await postWebsiteJson(
    '/feedback',
    { email, message, source },
    'Could not send your feedback. Please try again.'
  );
}
