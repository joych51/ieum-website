import { useEffect } from 'react'
import './LegalPage.css'
import logo from '../images/ieum-logo.png'

export type LegalDoc = 'terms' | 'privacy'

interface LegalPageProps {
  doc: LegalDoc
  onNavigateHome: () => void
  onNavigate: (doc: LegalDoc) => void
}

const TERMS_SECTIONS = [
  {
    title: '1. Introduction',
    body: (
      <>
        <p>
          Welcome to ieum, a social meetup and community application operated by
          82inone LLC, a New York registered company headquartered in Flushing,
          NY, USA (“ieum,” “we,” “our,” or “us”). These Terms of Service
          (“Terms”) govern your access to and use of the ieum mobile
          application, website, and related services (collectively, the
          “Service”).
        </p>
        <p>
          By creating an account or using ieum, you agree to be bound by these
          Terms. If you disagree, you must not access or use the Service.
        </p>
      </>
    ),
  },
  {
    title: '2. Eligibility and Account Registration',
    body: (
      <>
        <p>
          You must be at least 13 years old to use ieum. ieum is not intended
          for children under 13, in compliance with the Children’s Online
          Privacy Protection Act (COPPA).
        </p>
        <p>
          If you are under 18, you may use the Service only with the consent and
          supervision of a parent or legal guardian. ieum may request
          verification of such consent where required by applicable law.
        </p>
        <p>
          You agree to provide accurate and complete information during
          registration and to keep your account credentials secure. Each email
          address may be registered only once. You may not re-register using an
          email previously associated with a deleted account.
        </p>
        <p>
          ieum reserves the right to verify identity, suspend, or terminate
          accounts that violate these Terms or are suspected of fraudulent
          activity.
        </p>
      </>
    ),
  },
  {
    title: '3. Use of the Service',
    body: (
      <>
        <p>
          ieum allows users to host, join, and interact in social or community
          events. You agree to use the Service only for lawful purposes and in
          accordance with these Terms and community standards.
        </p>
        <p>
          You may not harass, threaten, or impersonate others; upload harmful or
          infringing content; attempt unauthorized access; or use automated
          tools without consent. ieum reserves the right to remove content,
          suspend access, or take other action to maintain community integrity.
        </p>
      </>
    ),
  },
  {
    title: '4. User Content and Intellectual Property',
    body: (
      <>
        <p>
          You retain ownership of content you post, but grant ieum a worldwide,
          non-exclusive, royalty-free license to host, display, and distribute
          it as necessary to operate the Service. You represent that your
          content does not infringe the rights of others.
        </p>
        <p>
          All ieum trademarks, design elements, and software are owned by
          82inone LLC and may not be copied or redistributed without written
          permission.
        </p>
      </>
    ),
  },
  {
    title: '5. Account Suspension and Deletion',
    body: (
      <>
        <p>
          You may pause or delete your account at any time through the in-app
          account settings.
        </p>
        <p>
          If you pause your account, you will lose access to the Service. You
          may reactivate by confirming reactivation during your next login
          attempt.
        </p>
        <p>
          If you delete your account, your request triggers a thirty (30)-day
          retention period (“Deletion Hold Period”). During this period, your
          account remains inaccessible. After 30 days, all personal data is
          permanently deleted from ieum’s systems. User references within events
          or group histories will remain labeled as “Deleted User.”
        </p>
        <p>
          The same email address cannot be used to create a new ieum account
          after deletion. If you experience issues reactivating your account or
          need assistance after suspension, contact our support team at{' '}
          <a href="mailto:ieum@82inone.com">ieum@82inone.com</a>. ieum may
          require identity verification before restoring access.
        </p>
        <p>
          ieum reserves the right to suspend or terminate accounts that violate
          these Terms, or for legal or system security reasons.
        </p>
      </>
    ),
  },
  {
    title: '6. Limitation of Liability',
    body: (
      <>
        <p>
          ieum is provided “as is” without warranties of any kind. To the
          maximum extent permitted by law, ieum and its affiliates, officers,
          and employees shall not be liable for:
        </p>
        <ul>
          <li>Any indirect, incidental, or consequential damages</li>
          <li>Loss of data, revenue, or goodwill</li>
          <li>Disputes between users or third-party actions</li>
        </ul>
        <p>
          ieum does not mediate disputes between hosts and participants. Users
          are solely responsible for their interactions and event activities.
        </p>
      </>
    ),
  },
  {
    title: '7. Indemnification',
    body: (
      <>
        <p>
          You agree to defend, indemnify, and hold harmless 82inone LLC, its
          affiliates, and employees from any claims, damages, or losses arising
          from:
        </p>
        <ul>
          <li>Your violation of these Terms</li>
          <li>Your misuse of the Service</li>
          <li>Your content or conduct toward other users</li>
        </ul>
      </>
    ),
  },
  {
    title: '8. Termination and Survival',
    body: (
      <p>
        ieum may modify, suspend, or discontinue any part of the Service at any
        time, with or without notice. Sections related to Limitation of
        Liability, Indemnification, and Governing Law shall survive termination.
      </p>
    ),
  },
  {
    title: '9. Governing Law and Jurisdiction',
    body: (
      <>
        <p>
          These Terms and any disputes arising out of or related to them shall
          be governed by the laws of the State of New York, without regard to
          conflict-of-law principles.
        </p>
        <p>
          All disputes shall be resolved exclusively in the courts located in
          New York County, New York, USA.
        </p>
      </>
    ),
  },
  {
    title: '10. Updates to These Terms',
    body: (
      <p>
        We may update or modify these Terms from time to time. Material changes
        will be notified through the app or our website. Continued use of the
        Service after such changes constitutes acceptance of the revised Terms.
      </p>
    ),
  },
  {
    title: '11. Contact Information',
    body: (
      <>
        <p>
          For account reactivation, support inquiries, or questions about these
          Terms, please contact:
        </p>
        <p className="legal-page__contact">
          ieum by 82inone LLC
          <br />
          <a href="mailto:ieum@82inone.com">ieum@82inone.com</a>
        </p>
      </>
    ),
  },
]

const PRIVACY_SECTIONS = [
  {
    title: '1. Introduction',
    body: (
      <>
        <p>
          This Privacy Policy describes how ieum by 82inone LLC (“ieum,” “we,”
          “our,” or “us”) collects, uses, stores, and protects your personal
          information when you use our mobile application, website, and related
          services (collectively, the “Service”).
        </p>
        <p>
          We are committed to safeguarding your privacy in accordance with the
          Federal Trade Commission Act, the New York SHIELD Act, and other
          applicable laws in the United States. By using ieum, you agree to this
          Privacy Policy. If you disagree, please discontinue use of the
          Service.
        </p>
      </>
    ),
  },
  {
    title: '2. Information We Collect',
    body: (
      <>
        <p>We may collect the following categories of information:</p>
        <ol>
          <li>
            <strong>Account Information</strong> — Email address, username,
            password, and optional profile information such as nickname and
            photo.
          </li>
          <li>
            <strong>Usage Information</strong> — Event participation, hosting
            activities, interactions, and preferences.
          </li>
          <li>
            <strong>Device and Technical Data</strong> — IP address, device
            type, operating system, and app version for performance and
            security.
          </li>
          <li>
            <strong>Location Information</strong> — Approximate or precise
            location, if you grant permission, for event recommendations and map
            features.
          </li>
          <li>
            <strong>Third-Party Data</strong> — Information received from
            integrated services such as Google Maps or Firebase for analytics,
            authentication, and app functionality.
          </li>
        </ol>
        <p>
          We do not collect sensitive information such as Social Security
          numbers, payment data, or biometric identifiers.
        </p>
      </>
    ),
  },
  {
    title: '3. How We Use Information',
    body: (
      <>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Provide, operate, and maintain the ieum Service</li>
          <li>Authenticate users and manage accounts</li>
          <li>Enable event hosting, participation, and recommendations</li>
          <li>Improve app performance, safety, and user experience</li>
          <li>Detect, prevent, and investigate fraud or security issues</li>
          <li>Comply with legal obligations and enforcement requests</li>
        </ul>
        <p>We never sell your personal data to third parties.</p>
      </>
    ),
  },
  {
    title: '4. Data Retention and Deletion',
    body: (
      <>
        <p>
          When you request account deletion, your data is retained for thirty
          (30) days before being permanently erased (“Deletion Hold Period”).
          During this period, your account is inaccessible. After 30 days, all
          personal information is permanently deleted from ieum’s active
          systems.
        </p>
        <p>
          Deleted users are displayed as “Deleted User” in prior event history.
          Once deleted, the same email address cannot be used to register a new
          account. Suspended accounts remain stored but inaccessible until
          reactivated by the user.
        </p>
      </>
    ),
  },
  {
    title: '5. Data Sharing and Third Parties',
    body: (
      <>
        <p>
          We may share limited information as necessary to operate our Service:
        </p>
        <ul>
          <li>
            <strong>Firebase (Google LLC)</strong> — authentication, analytics,
            and performance monitoring
          </li>
          <li>
            <strong>Google Maps Platform</strong> — map display and location
            services
          </li>
          <li>
            <strong>Cloud hosting provider</strong> — U.S.-based infrastructure
            for secure data storage
          </li>
        </ul>
        <p>
          All third parties are bound by data processing agreements ensuring
          compliance with U.S. privacy standards. We do not sell or rent
          personal data to advertisers.
        </p>
      </>
    ),
  },
  {
    title: '6. Security Measures',
    body: (
      <>
        <p>
          We implement reasonable physical, technical, and administrative
          safeguards to protect personal data in accordance with the New York
          SHIELD Act, including:
        </p>
        <ul>
          <li>Encrypted data transmission (HTTPS)</li>
          <li>Secure cloud storage with limited access control</li>
          <li>Regular security monitoring and incident response protocols</li>
        </ul>
        <p>
          Despite these efforts, no system is entirely secure, and we cannot
          guarantee absolute protection.
        </p>
      </>
    ),
  },
  {
    title: '7. Children’s Privacy',
    body: (
      <>
        <p>
          ieum is not intended for children under 13 years of age. We do not
          knowingly collect personal information from anyone under 13.
        </p>
        <p>
          If we learn that we have inadvertently collected such information, we
          will promptly delete it in compliance with the Children’s Online
          Privacy Protection Act (COPPA).
        </p>
      </>
    ),
  },
  {
    title: '8. User Rights',
    body: (
      <>
        <p>You may exercise the following rights:</p>
        <ul>
          <li>
            <strong>Access</strong> — Request a copy of your personal data.
          </li>
          <li>
            <strong>Correction</strong> — Update or modify inaccurate
            information.
          </li>
          <li>
            <strong>Deletion</strong> — Request deletion of your account and
            personal data.
          </li>
          <li>
            <strong>Pause</strong> — Temporarily suspend your account without
            deletion.
          </li>
          <li>
            <strong>Inquiries</strong> — Contact us directly to exercise any of
            these rights.
          </li>
        </ul>
        <p>We may verify your identity before processing such requests.</p>
      </>
    ),
  },
  {
    title: '9. International Data Transfer',
    body: (
      <p>
        ieum stores and processes all user data in U.S.-based cloud servers. We
        do not transfer or process data outside of the United States.
      </p>
    ),
  },
  {
    title: '10. Updates to This Policy',
    body: (
      <p>
        We may revise this Privacy Policy periodically. If there are material
        changes, we will notify you via the app or website. Continued use of
        ieum after such changes constitutes acceptance of the updated Policy.
      </p>
    ),
  },
  {
    title: '11. Contact Information',
    body: (
      <p className="legal-page__contact">
        ieum by 82inone LLC
        <br />
        Flushing, NY, USA
        <br />
        <a href="mailto:ieum@82inone.com">ieum@82inone.com</a>
      </p>
    ),
  },
]

const DOC_META: Record<
  LegalDoc,
  { title: string; sections: typeof TERMS_SECTIONS }
> = {
  terms: {
    title: 'Terms of Service',
    sections: TERMS_SECTIONS,
  },
  privacy: {
    title: 'Privacy Policy',
    sections: PRIVACY_SECTIONS,
  },
}

const LegalPage = ({ doc, onNavigateHome, onNavigate }: LegalPageProps) => {
  const { title, sections } = DOC_META[doc]
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${title} — ieum`
    return () => {
      document.title = 'IEUM - Connect Through Meetups'
    }
  }, [title])

  return (
    <div className="legal-page">
      <header className="legal-page__header">
        <div className="legal-page__header-inner">
          <button
            type="button"
            className="legal-page__brand"
            onClick={onNavigateHome}
            aria-label="Back to home"
          >
            <img src={logo} alt="ieum" className="legal-page__logo" />
          </button>
          <nav className="legal-page__nav" aria-label="Legal documents">
            <button
              type="button"
              className={`legal-page__nav-link${doc === 'terms' ? ' is-active' : ''}`}
              onClick={() => onNavigate('terms')}
            >
              Terms of Service
            </button>
            <button
              type="button"
              className={`legal-page__nav-link${doc === 'privacy' ? ' is-active' : ''}`}
              onClick={() => onNavigate('privacy')}
            >
              Privacy Policy
            </button>
          </nav>
        </div>
      </header>

      <main className="legal-page__main">
        <article className="legal-page__article">
          <p className="legal-page__eyebrow">ieum by 82inone LLC</p>
          <h1 className="legal-page__title">{title}</h1>

          <div className="legal-page__body">
            {sections.map((section) => (
              <section key={section.title} className="legal-page__section">
                <h2>{section.title}</h2>
                {section.body}
              </section>
            ))}
          </div>

          <p className="legal-page__copyright">
            © {currentYear} ieum by 82inone LLC. All rights reserved.
          </p>
        </article>
      </main>

      <footer className="legal-page__footer">
        <button type="button" className="legal-page__back" onClick={onNavigateHome}>
          ← Back to home
        </button>
      </footer>
    </div>
  )
}

export default LegalPage
