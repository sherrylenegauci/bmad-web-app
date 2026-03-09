import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy | Brew & Bass",
  description: "How we collect, use, and protect your personal data.",
}

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="font-body text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        &larr; Back to home
      </Link>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: 9 March 2026</p>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h3]:mt-6 [&_h3]:text-base [&_h3]:font-semibold [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:text-sm [&_ul]:text-muted-foreground [&_li]:mt-1">
        <h2>1. Who We Are</h2>
        <p>
          Brew &amp; Bass is a curated coffee and vinyl e-commerce platform based in the United
          Kingdom. This privacy policy explains how we collect, use, store, and protect your
          personal data when you use our website and services.
        </p>

        <h2>2. Data We Collect</h2>
        <h3>Account Information</h3>
        <p>When you create an account, we collect:</p>
        <ul>
          <li>Your name and email address</li>
          <li>An encrypted hash of your password (we never store your actual password)</li>
        </ul>

        <h3>Order Information</h3>
        <p>When you place an order, we collect:</p>
        <ul>
          <li>Delivery address</li>
          <li>Order details and payment transaction references</li>
        </ul>

        <h3>Subscription Information</h3>
        <p>If you subscribe to our coffee delivery service, we store your plan, status, and delivery schedule.</p>

        <h3>Technical Data</h3>
        <ul>
          <li>IP address (for rate limiting and security)</li>
          <li>Browser type and device information</li>
          <li>Pages visited and interactions (if analytics cookies are accepted)</li>
        </ul>

        <h2>3. How We Use Your Data</h2>
        <ul>
          <li>To create and manage your account</li>
          <li>To process and deliver your orders</li>
          <li>To manage your coffee subscription</li>
          <li>To communicate about your orders and account</li>
          <li>To improve our website (with your consent, via analytics)</li>
          <li>To prevent fraud and ensure security</li>
        </ul>

        <h2>4. Cookies</h2>
        <h3>Essential Cookies</h3>
        <p>
          These are required for the website to function. They include session cookies for
          authentication and cart persistence. You cannot opt out of essential cookies.
        </p>

        <h3>Analytics Cookies</h3>
        <p>
          With your consent, we use analytics cookies to understand how visitors use our site.
          You can accept or reject these when you first visit, and change your preference at any
          time by clearing your browser&apos;s local storage.
        </p>

        <h2>5. Your Rights (GDPR)</h2>
        <p>Under the UK GDPR, you have the right to:</p>
        <ul>
          <li><strong>Access</strong> &mdash; Request a copy of your personal data</li>
          <li><strong>Rectification</strong> &mdash; Correct inaccurate data (via your account settings)</li>
          <li><strong>Erasure</strong> &mdash; Delete your account and all associated data</li>
          <li><strong>Restriction</strong> &mdash; Limit how we process your data</li>
          <li><strong>Portability</strong> &mdash; Receive your data in a structured format</li>
          <li><strong>Object</strong> &mdash; Object to processing based on legitimate interests</li>
        </ul>
        <p>
          To exercise your right to erasure, visit your{" "}
          <Link href="/account/privacy" className="underline hover:text-foreground">
            account privacy settings
          </Link>
          .
        </p>

        <h2>6. Data Retention</h2>
        <p>
          We retain your account data for as long as your account is active. When you delete your
          account, all personal data is permanently removed from our systems, including order
          history, subscription data, and session records.
        </p>

        <h2>7. Data Security</h2>
        <p>
          We use industry-standard measures to protect your data, including encrypted passwords
          (Argon2), HTTPS encryption, and secure session management. Payment processing is handled
          by our payment provider; we do not store card details.
        </p>

        <h2>8. Contact</h2>
        <p>
          For privacy-related queries, contact us at{" "}
          <a href="mailto:privacy@brewandbass.com" className="underline hover:text-foreground">
            privacy@brewandbass.com
          </a>
          .
        </p>
      </div>
    </div>
  )
}
