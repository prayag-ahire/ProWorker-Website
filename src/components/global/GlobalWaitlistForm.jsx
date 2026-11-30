import { useState } from 'react';
import { joinWaitlist } from '../../services/waitlistService';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Worker waitlist — saves the email to the ProWorker backend. */
export default function GlobalWaitlistForm({
  id = 'waitlist-email',
  tone = 'light',
  source = 'global_home',
}) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [alreadyJoined, setAlreadyJoined] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setError('');

    const trimmedEmail = email.trim();
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError('Enter a valid email.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await joinWaitlist(trimmedEmail, source);
      setAlreadyJoined(result.alreadyJoined);
      setDone(true);
    } catch (err) {
      setError(err.message || 'Could not join the waitlist. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <p className={`global-waitlist-done global-tone-${tone}`} role="status">
        <span aria-hidden="true">✓</span>
        {alreadyJoined ? 'You’re already on the list.' : 'You’re on the list. We’ll be in touch.'}
      </p>
    );
  }

  return (
    <form className={`global-email-form global-tone-${tone}`} onSubmit={handleSubmit} noValidate>
      <div className="global-email-field">
        <label className="visually-hidden" htmlFor={id}>
          Email address
        </label>
        <input
          id={id}
          type="email"
          autoComplete="email"
          required
          disabled={submitting}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
        <button type="submit" className="global-email-submit" disabled={submitting}>
          {submitting ? 'Joining…' : 'Join waitlist'}
        </button>
      </div>
      {error && (
        <p className="global-form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
