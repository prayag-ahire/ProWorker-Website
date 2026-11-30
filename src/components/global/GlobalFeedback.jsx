import { useState } from 'react';
import { submitFeedback } from '../../services/feedbackService';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE = 5;
const MAX_MESSAGE = 2000;

export default function GlobalFeedback() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setError('');

    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError('Enter a valid email.');
      return;
    }

    if (trimmedMessage.length < MIN_MESSAGE) {
      setError('Write a few words so we can understand your feedback.');
      return;
    }

    setSubmitting(true);
    try {
      await submitFeedback({ email: trimmedEmail, message: trimmedMessage, source: 'global_home' });
      setDone(true);
    } catch (err) {
      setError(err.message || 'Could not send your feedback. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="feedback" className="global-feedback">
      <div className="container global-feedback-inner">
        <div className="global-feedback-copy">
          <p className="global-eyebrow">Feedback</p>
          <h2>Tell us what you think.</h2>
          <p className="global-section-lead global-hide-mobile">
            Missing something? Have an idea? Send us a note and we will read it.
          </p>
        </div>

        {done ? (
          <p className="global-waitlist-done global-tone-light" role="status">
            <span aria-hidden="true">✓</span>
            Thanks. We got your message.
          </p>
        ) : (
          <form className="global-feedback-form" onSubmit={handleSubmit} noValidate>
            <div className="global-field">
              <label htmlFor="feedback-email">Email</label>
              <input
                id="feedback-email"
                type="email"
                autoComplete="email"
                required
                disabled={submitting}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>

            <div className="global-field">
              <label htmlFor="feedback-message">Message</label>
              <textarea
                id="feedback-message"
                required
                rows={5}
                maxLength={MAX_MESSAGE}
                disabled={submitting}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What would make ProWorker better for you?"
              />
            </div>

            {error && (
              <p className="global-form-error global-feedback-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="global-email-submit global-feedback-submit" disabled={submitting}>
              {submitting ? 'Sending…' : 'Send feedback'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
