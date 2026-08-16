import { useEffect, useState, type FormEvent } from 'react'
import './SupportPage.css'
import logo from '../images/ieum-logo.png'

export type SupportPageType = 'help' | 'faq'

interface SupportPageProps {
  page: SupportPageType
  onNavigateHome: () => void
  onNavigate: (page: SupportPageType) => void
}

const FAQ_ITEMS = [
  {
    question: 'How do I create an account on ieum?',
    answer:
      'Download ieum from the App Store or Google Play, then sign up with your email address. You will receive a verification email to activate your account. Each email can only be used once.',
  },
  {
    question: 'What is the minimum age to use ieum?',
    answer:
      'You must be at least 13 years old to use ieum. If you are under 18, you may use the app only with the consent and supervision of a parent or legal guardian.',
  },
  {
    question: 'How do I create or join a meetup?',
    answer:
      'To create a meetup, open the app and tap the create button, then set the title, location, time, and participant limit. To join one, browse or search events and tap Join on any meetup that interests you.',
  },
  {
    question: 'Can I leave a meetup after joining?',
    answer:
      'Yes. Open the event details and choose Leave Event. The host and other participants will no longer see you on the attendee list.',
  },
  {
    question: 'How do I pause or delete my account?',
    answer:
      'Go to Account Settings in the app. You can pause your account temporarily and reactivate it later by logging in again. If you delete your account, there is a 30-day hold period before your personal data is permanently removed. After deletion, the same email cannot be used to register again.',
  },
  {
    question: 'I forgot my password. How can I reset it?',
    answer:
      'On the login screen, tap Forgot Password and enter the email linked to your account. Follow the reset link we send you to create a new password.',
  },
  {
    question: 'Why am I not receiving notification emails or push alerts?',
    answer:
      'Check your spam or junk folder for emails. For push notifications, make sure ieum has notification permission enabled in your device settings, and that you are signed in to the correct account.',
  },
  {
    question: 'How does location work in ieum?',
    answer:
      'If you allow location access, ieum can show nearby meetups and map features. You can change or revoke location permission anytime in your device settings. Approximate or precise location is only used when you grant permission.',
  },
  {
    question: 'How do I report inappropriate content or users?',
    answer:
      'Open the relevant profile, event, or chat and use the Report option. You can also contact us through the Help Center with details. We review reports and may remove content or suspend accounts that violate our Terms.',
  },
  {
    question: 'Is my personal data sold to third parties?',
    answer:
      'No. ieum does not sell your personal data. We only share limited information with service providers needed to run the app, such as authentication, maps, and hosting. See our Privacy Policy for full details.',
  },
]

const SUPPORT_EMAIL = '82inone@gmail.com'

const SupportPage = ({ page, onNavigateHome, onNavigate }: SupportPageProps) => {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [replyEmail, setReplyEmail] = useState('')
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title =
      page === 'help' ? 'Help Center — ieum' : 'FAQ — ieum'
    return () => {
      document.title = 'IEUM - Connect Through Meetups'
    }
  }, [page])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !body.trim() || !replyEmail.trim()) return

    setStatus('sending')
    setErrorMessage('')

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${SUPPORT_EMAIL}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `[ieum Help Center] ${title.trim()}`,
            title: title.trim(),
            message: body.trim(),
            email: replyEmail.trim(),
            _replyto: replyEmail.trim(),
            _template: 'table',
            _captcha: 'false',
          }),
        }
      )

      if (!response.ok) {
        throw new Error('Failed to send message')
      }

      setStatus('success')
      setTitle('')
      setBody('')
      setReplyEmail('')
    } catch {
      setStatus('error')
      setErrorMessage(
        'Something went wrong. Please try again, or email us directly at 82inone@gmail.com.'
      )
    }
  }

  return (
    <div className="support-page">
      <header className="support-page__header">
        <div className="support-page__header-inner">
          <button
            type="button"
            className="support-page__brand"
            onClick={onNavigateHome}
            aria-label="Back to home"
          >
            <img src={logo} alt="ieum" className="support-page__logo" />
          </button>
          <nav className="support-page__nav" aria-label="Support">
            <button
              type="button"
              className={`support-page__nav-link${page === 'help' ? ' is-active' : ''}`}
              onClick={() => onNavigate('help')}
            >
              Help Center
            </button>
            <button
              type="button"
              className={`support-page__nav-link${page === 'faq' ? ' is-active' : ''}`}
              onClick={() => onNavigate('faq')}
            >
              FAQ
            </button>
          </nav>
        </div>
      </header>

      <main className="support-page__main">
        {page === 'help' ? (
          <div className="support-page__content">
            <p className="support-page__eyebrow">Support</p>
            <h1 className="support-page__title">Help Center</h1>
            <p className="support-page__intro">
              Need help with ieum? Send us a message and our team will get back
              to you as soon as possible.
            </p>

            {status === 'success' ? (
              <div className="support-page__success" role="status">
                <h2>Message sent</h2>
                <p>
                  Thanks for reaching out. We received your message and will
                  reply soon.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setStatus('idle')}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="support-page__form" onSubmit={handleSubmit}>
                <label className="support-page__field">
                  <span>Title</span>
                  <input
                    type="text"
                    name="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Brief summary of your issue"
                    required
                    maxLength={120}
                    disabled={status === 'sending'}
                  />
                </label>

                <label className="support-page__field">
                  <span>Your email</span>
                  <input
                    type="email"
                    name="reply_email"
                    value={replyEmail}
                    onChange={(e) => setReplyEmail(e.target.value)}
                    placeholder="So we can reply to you"
                    required
                    disabled={status === 'sending'}
                  />
                </label>

                <label className="support-page__field">
                  <span>Message</span>
                  <textarea
                    name="body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Describe your question or problem in detail"
                    required
                    rows={8}
                    disabled={status === 'sending'}
                  />
                </label>

                {status === 'error' && (
                  <p className="support-page__error" role="alert">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn-primary support-page__submit"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Sending…' : 'Submit'}
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="support-page__content">
            <p className="support-page__eyebrow">Support</p>
            <h1 className="support-page__title">FAQ</h1>
            <p className="support-page__intro">
              Common questions about using ieum. Still need help? Visit the Help
              Center.
            </p>

            <div className="support-page__faq-list">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index
                return (
                  <div
                    key={item.question}
                    className={`support-page__faq-item${isOpen ? ' is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="support-page__faq-question"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenIndex(isOpen ? null : index)
                      }
                    >
                      <span>{item.question}</span>
                      <span className="support-page__faq-icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="support-page__faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="support-page__faq-cta">
              <p>Didn’t find what you need?</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('help')}
              >
                Go to Help Center
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="support-page__footer">
        <button type="button" className="support-page__back" onClick={onNavigateHome}>
          ← Back to home
        </button>
      </footer>
    </div>
  )
}

export default SupportPage
