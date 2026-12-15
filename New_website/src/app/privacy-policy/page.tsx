import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';
import { LegalLayout } from '@/components/layout/LegalLayout';

export const metadata: Metadata = createMetadata({
  title: 'Privacy Policy',
  description: 'Learn how Groovia collects, uses, and protects your personal information in compliance with India\'s DPDP Act 2023.',
  path: '/privacy-policy',
});

const SECTIONS = [
  { id: 'who-we-are', title: '1. Who We Are' },
  { id: 'information-collect', title: '2. Information We Collect' },
  { id: 'how-we-use', title: '3. How We Use Your Information' },
  { id: 'whatsapp-meta', title: '4. WhatsApp & Meta' },
  { id: 'data-storage', title: '5. Data Storage & Retention' },
  { id: 'your-rights', title: '6. Your Rights' },
  { id: 'cookies', title: '7. Cookies & Tracking' },
  { id: 'security', title: '8. Security' },
  { id: 'data-breach', title: '9. Data Breach Notification' },
  { id: 'childrens-privacy', title: '10. Children\'s Privacy' },
  { id: 'data-deletion', title: '11. Data Deletion & Your Rights' },
  { id: 'changes-policy', title: '12. Changes to This Policy' },
  { id: 'contact', title: '13. Contact Us' },
];

// Get today's date formatted
const today = new Date().toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      description="How Groovia collects, uses, and protects your information."
      effectiveDate={today}
      lastUpdated={today}
      sections={SECTIONS}
    >
      <p>
        This Privacy Policy explains how <strong>Groovia</strong> collects, uses, and protects information when you use groovia.co.in or interact with a shop using Groovia (&quot;the Service&quot;).
      </p>

      <section id="who-we-are" className="section-block">
        <h2>1. Who We Are</h2>
        <p>
          Groovia provides tools for local businesses to manage customer orders. Groovia is <strong>not</strong> a delivery service and does not operate as a marketplace — each shop using Groovia is an independent, separately owned business.
        </p>
        <div className="highlight-box">
          <p className="!mb-2"><strong>Business Location:</strong> Ahmedabad, Gujarat, India</p>
          <p className="!mb-2"><strong>Contact:</strong> <a href="/contact">Contact Groovia</a></p>
          <p className="!mb-0"><strong>Phone:</strong> <a href="tel:+917016191861">+91 70161 91861</a></p>
        </div>
      </section>

      <section id="information-collect" className="section-block">
        <h2>2. Information We Collect</h2>

        <h3>2.1 From Customers Placing an Order</h3>
        <ul>
          <li>Name</li>
          <li>Phone number (WhatsApp number)</li>
          <li>Order details (items, quantities, pickup time, payment method selected)</li>
        </ul>

        <h3>2.2 From Shopkeepers Using the Service</h3>
        <ul>
          <li>Shop name, owner phone number, shop address</li>
          <li>Product catalog data (names, prices, stock levels)</li>
          <li>Order history and status updates</li>
        </ul>

        <h3>2.3 Automatically Collected</h3>
        <ul>
          <li>Basic technical data when you visit groovia.co.in (browser type, general usage), for keeping the site working correctly.</li>
          <li>Groovia does not use tracking cookies for advertising.</li>
        </ul>

        <div className="warning-box">
          <p className="!mb-0">
            <strong>Important:</strong> We do not collect payment card details, UPI PINs, or bank information — all payments (cash or UPI) are handled directly between the customer and the shop, outside the Service.
          </p>
        </div>
      </section>

      <section id="how-we-use" className="section-block">
        <h2>3. How We Use Your Information</h2>
        <p>We use the information above only to:</p>
        <ul>
          <li>Create and route your order to the correct shop</li>
          <li>Send order status updates via WhatsApp (accepted, rejected, ready, completed)</li>
          <li>Let shopkeepers manage their catalog, stock, and daily orders</li>
          <li>Maintain a basic order history for the customer and shop</li>
          <li>Improve the reliability of the Service</li>
        </ul>
        <div className="highlight-box">
          <p className="!mb-0">
            We <strong>do not sell</strong> your personal data to third parties, and we <strong>do not use</strong> your order or chat content for advertising.
          </p>
        </div>
      </section>

      <section id="whatsapp-meta" className="section-block">
        <h2>4. WhatsApp & Meta</h2>
        <p>
          Groovia sends and receives order-related messages using the <strong>Meta WhatsApp Business Platform (Cloud API)</strong>. When you place an order or interact with a shop via WhatsApp, your message content is transmitted through Meta&apos;s infrastructure to deliver the service.
        </p>
        <p>
          Meta acts as a data processor for this messaging traffic under its own Business Messaging data terms. <strong>Meta does not use this traffic to serve you ads.</strong>
        </p>
        <p>
          By placing an order or messaging a shop through Groovia on WhatsApp, you consent to receive service-related messages (order confirmations, status updates) via WhatsApp for that order.
        </p>
      </section>

      <section id="data-storage" className="section-block">
        <h2>5. Data Storage & Retention</h2>
        <p>
          Order and account data is stored on systems with safeguards designed to protect it.
        </p>
        <p>
          We retain order history for as long as reasonably needed to provide the Service and meet basic business record-keeping needs, after which it may be anonymized or deleted.
        </p>
        <table>
          <thead>
            <tr>
              <th>Data Type</th>
              <th>Retention Period</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Active Account Data</td>
              <td>Duration of active account</td>
            </tr>
            <tr>
              <td>Order History</td>
              <td>As long as reasonably needed</td>
            </tr>
            <tr>
              <td>Legal Records (if applicable)</td>
              <td>As required by Indian law</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="your-rights" className="section-block">
        <h2>6. Your Rights</h2>
        <p>
          Under the <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong> and applicable Indian law, you have the right to:
        </p>
        <ul>
          <li>Access the personal data we hold about you</li>
          <li>Request correction of inaccurate data</li>
          <li>Request deletion of your data, subject to legal/record-keeping requirements</li>
          <li>Withdraw consent for future messages (you can stop an order conversation at any time)</li>
        </ul>
        <p>
          To exercise any of these rights, use our <a href="/contact">contact page</a>.
        </p>

        <h3>Grievance Officer</h3>
        <div className="highlight-box">
          <p className="!mb-0"><strong>Contact:</strong> <a href="/contact">Contact Groovia</a></p>
        </div>
      </section>

      <section id="cookies" className="section-block">
        <h2>7. Cookies & Tracking</h2>
        <p>
          Groovia uses minimal cookies to keep our website functioning correctly. We do not use tracking cookies for advertising or third-party profiling.
        </p>

        <h3>Types of Cookies We Use</h3>
        <ul>
          <li><strong>Essential Cookies:</strong> Required for basic site functionality</li>
          <li><strong>Session Cookies:</strong> Keep you logged in during your session</li>
          <li><strong>Preference Cookies:</strong> Remember your basic preferences (language, region)</li>
        </ul>

        <h3>Cookie Preferences</h3>
        <p>
          You can control cookies through your browser settings. Please note that disabling essential cookies may impact site functionality.
        </p>
        <p>
          When we introduce a cookie preference banner in the future, you will be able to manage all cookie categories directly from our website.
        </p>
      </section>

      <section id="security" className="section-block">
        <h2>8. Security</h2>
        <p>
          We use appropriate technical and organizational safeguards designed to protect personal information. No system can be guaranteed to be completely secure.
        </p>
      </section>

      <section id="data-breach" className="section-block">
        <h2>9. Data Breach Notification</h2>
        <p>
          If a data incident affects personal information, we will investigate and provide notices as required by applicable law.
        </p>
      </section>

      <section id="childrens-privacy" className="section-block">
        <h2>10. Children&apos;s Privacy</h2>
        <p>
          The Service is not directed at children under 18. We do not knowingly collect data from minors.
        </p>
        <p>
          If you believe we have inadvertently collected data from a minor, please use our <a href="/contact">contact page</a> so we can review it.
        </p>
      </section>

      <section id="data-deletion" className="section-block">
        <h2>11. Data Deletion & Your Rights</h2>
        <p>
          We believe in your right to control your data. At any time, you may request the deletion of your account and all associated personal data.
        </p>
        <p>To submit a request:</p>
        <ul>
          <li>Visit our <a href="/data-deletion">Data Deletion Request Page</a>, or</li>
          <li>Use our <a href="/contact">contact page</a></li>
        </ul>
        <p>
          Upon receipt of your request, we will verify your identity and process the deletion within <strong>30 days</strong>. Please note that certain data may be retained for legally mandated periods (such as tax invoices or financial records) as required by Indian law.
        </p>
        <div className="highlight-box">
          <p className="!mb-0">
            We will verify the request and process deletion within 30 days, except where information must be retained by law.
          </p>
        </div>
      </section>

      <section id="changes-policy" className="section-block">
        <h2>12. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Material changes will be reflected with an updated &quot;Last updated&quot; date on this page.
        </p>
        <p>
          For significant changes, we may also notify registered users via email or in-app notification.
        </p>
      </section>

      <section id="contact" className="section-block">
        <h2>13. Contact Us</h2>
        <p>Questions about this Privacy Policy or your data:</p>
        <div className="highlight-box">
          <p className="!mb-2"><strong>Groovia</strong></p>
          <p className="!mb-2">Ahmedabad, Gujarat, India</p>
          <p className="!mb-2"><strong>Contact:</strong> <a href="/contact">Contact Groovia</a></p>
          <p className="!mb-0"><strong>Phone:</strong> <a href="tel:+917016191861">+91 70161 91861</a></p>
        </div>
      </section>
    </LegalLayout>
  );
}
