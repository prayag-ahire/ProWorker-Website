import { postWebsiteJson } from './websiteApi';

/**
 * Join the ProWorker global waitlist.
 * Resolves with { alreadyJoined }. Throws an Error with a user-facing message on failure.
 */
export async function joinWaitlist(email, source = 'global_home') {
  const data = await postWebsiteJson(
    '/waitlist',
    { email, source },
    'Could not join the waitlist. Please try again.'
  );

  return { alreadyJoined: Boolean(data?.alreadyJoined) };
}
