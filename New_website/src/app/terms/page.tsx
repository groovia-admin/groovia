import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';
import { LegalLayout } from '@/components/layout/LegalLayout';

export const metadata: Metadata = createMetadata({
  title: 'Terms & Conditions',
  description: 'Terms and conditions governing your use of Groovia\'s ordering platform and services.',
  path: '/terms',
});

const SECTIONS = [
  { id: 'what-groovia-is', title: '1. What Groovia Is' },
  { id: 'orders', title: '2. Orders' },
  { id: 'payments', title: '3. Payments' },
  { id: 'shopkeeper-responsibilities', title: '4. Shopkeeper Responsibilities' },
  { id: 'customer-responsibilities', title: '5. Customer Responsibilities' },
  { id: 'whatsapp-consent', title: '6. WhatsApp Messaging Consent' },
  { id: 'subscription', title: '7. Subscription Terms' },
  { id: 'refund-policy', title: '8. Refund & Cancellation Policy' },
  { id: 'sla', title: '9. Service Level & Availability' },
  { id: 'limitation-liability', title: '10. Limitation of Liability' },
  { id: 'independent-businesses', title: '11. Independent Businesses' },
  { id: 'termination', title: '12. Termination' },
  { id: 'changes-terms', title: '13. Changes to These Terms' },
  { id: 'governing-law', title: '14. Governing Law' },
  { id: 'contact-terms', title: '15. Contact Us' },
];

// Get today's date formatted
const today = new Date().toLocaleDateString('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      description="The rules and guidelines for using Groovia's platform and services."
      effectiveDate={today}
      lastUpdated={today}
      sections={SECTIONS}
    >
      <p>
        These Terms &amp; Conditions (&quot;Terms&quot;) govern your use of <a href="https://groovia.co.in">groovia.co.in</a> and Groovia&apos;s services (&quot;the Service&quot;), operated by <strong>Groovia</strong> in Ahmedabad, Gujarat, India.
      </p>
      <p>
        By scanning a Groovia QR code, browsing a shop&apos;s catalog, placing an order, or messaging a shop through Groovia on WhatsApp, you agree to these Terms.
      </p>

      <section id="what-groovia-is" className="section-block">
        <h2>1. What Groovia Is</h2>
        <p>
          Groovia is a digital order management layer that lets customers browse a local shop&apos;s product catalog and place orders, which the shop receives and manages via WhatsApp.
        </p>
        <p><strong>Groovia is NOT:</strong></p>
        <ul>
          <li>A delivery or logistics service (no riders, no delivery guarantee)</li>
          <li>A marketplace (each shop is an independent business, not owned or operated by Groovia)</li>
          <li>A payment processor (Groovia does not collect, hold, or process any payment)</li>
        </ul>
        <p>
          Groovia&apos;s role is limited to relaying order information between customers and shops and providing shops with basic order/catalog management tools.
        </p>
      </section>

      <section id="orders" className="section-block">
        <h2>2. Orders</h2>
        <ul>
          <li>Placing an order through Groovia sends an order request to the shop via WhatsApp. The shop, not Groovia, decides whether to accept or reject each order, based on stock availability and other factors.</li>
          <li>Prices, stock levels, and product availability shown in a shop&apos;s catalog are set and maintained by that shop. Groovia does not guarantee their accuracy and is not responsible for pricing errors, stock discrepancies, or unavailable items.</li>
          <li>Order confirmation, rejection, and status updates are sent via WhatsApp. Response times are the shop&apos;s responsibility — Groovia does not guarantee a response within any specific time.</li>
          <li>Pickup arrangements (time, location) are between the customer and the shop.</li>
        </ul>
      </section>

      <section id="payments" className="section-block">
        <h2>3. Payments</h2>
        <div className="highlight-box">
          <p className="!mb-0">
            All payments (cash or UPI) are made <strong>directly between the customer and the shop</strong> at the time of pickup or as otherwise agreed with the shop. Groovia does not process, hold, or have visibility into completed payment transactions, and is not a party to the payment.
          </p>
        </div>
      </section>

      <section id="shopkeeper-responsibilities" className="section-block">
        <h2>4. Shopkeeper Responsibilities</h2>
        <p>Shops using Groovia agree to:</p>
        <ul>
          <li>Keep their product catalog, pricing, and stock levels reasonably accurate and up to date</li>
          <li>Respond to orders in a timely manner</li>
          <li>Honor orders accepted through the Service at the price shown at the time of order</li>
          <li>Comply with applicable local laws relevant to their business (FSSAI, local trade licenses, etc. — Groovia does not verify or guarantee any shop&apos;s licensing or compliance)</li>
        </ul>
      </section>

      <section id="customer-responsibilities" className="section-block">
        <h2>5. Customer Responsibilities</h2>
        <p>Customers agree to:</p>
        <ul>
          <li>Provide accurate name and phone number when placing an order</li>
          <li>Honor orders they place (arrive for pickup as agreed, or communicate cancellations directly with the shop)</li>
          <li>Use the Service only for personal, non-commercial ordering purposes</li>
        </ul>
      </section>

      <section id="whatsapp-consent" className="section-block">
        <h2>6. WhatsApp Messaging Consent</h2>
        <p>
          By placing an order or messaging a shop through Groovia, you consent to receive order-related messages (confirmations, status updates, order history) via WhatsApp.
        </p>
        <p>
          Message delivery depends on WhatsApp/Meta&apos;s infrastructure and is subject to their availability.
        </p>
      </section>

      <section id="subscription" className="section-block">
        <h2>7. Subscription Terms (Shopkeepers)</h2>
        <ul>
          <li>Shops may access Groovia under a pilot/trial period as separately communicated, after which continued use is subject to the applicable subscription fee then in effect.</li>
          <li>Subscription fees, billing frequency, and cancellation terms will be confirmed separately with each shop before charges begin.</li>
          <li>Groovia reserves the right to suspend a shop&apos;s access to the Service for non-payment, misuse, or breach of these Terms.</li>
        </ul>
      </section>

      <section id="refund-policy" className="section-block">
        <h2>8. Refund &amp; Cancellation Policy</h2>

        <h3>8.1 For Shopkeeper Subscriptions</h3>
        <ul>
          <li><strong>Cancellation:</strong> You may cancel your subscription at any time through our <a href="/contact">contact page</a>. Cancellation takes effect at the end of the current billing period.</li>
          <li><strong>Monthly Subscriptions:</strong> No refund for the current billing month after payment. Service continues until the end of the paid period.</li>
          <li><strong>Annual Subscriptions:</strong> Pro-rata refund available if cancelled within the first 30 days. After 30 days, no refund for unused periods.</li>
          <li><strong>Trial Period:</strong> If a paid trial is offered, you may request a full refund within the trial period.</li>
          <li><strong>Refund Timeline:</strong> Approved refunds are processed within 7–14 business days via the original payment method.</li>
        </ul>

        <h3>8.2 For Customer Orders</h3>
        <ul>
          <li>Groovia does not process customer payments and cannot issue refunds for orders.</li>
          <li>All refund requests, quality complaints, or returns are handled directly by the shop that fulfilled your order.</li>
          <li>Please contact the shop directly for any refund or return needs.</li>
        </ul>

        <h3>8.3 Exceptions</h3>
        <p>Full refunds may be provided at Groovia&apos;s discretion in cases of:</p>
        <ul>
          <li>Technical inability to deliver the Service for extended periods</li>
          <li>Legal requirement</li>
          <li>Duplicate or erroneous charges</li>
        </ul>
      </section>

      <section id="sla" className="section-block">
        <h2>9. Service Level &amp; Availability</h2>
        <p>
          Groovia aims to provide reliable service, but cannot guarantee uninterrupted availability.
        </p>

        <p>
          Service availability may be affected by maintenance, connectivity, or circumstances outside our control. We do not guarantee uninterrupted availability or a specific support response time.
        </p>
      </section>

      <section id="limitation-liability" className="section-block">
        <h2>10. Limitation of Liability</h2>
        <p>To the maximum extent permitted by law, Groovia is not liable for:</p>
        <ul>
          <li>Losses arising from a shop&apos;s failure to fulfill, accept, or correctly price an order</li>
          <li>Product quality, safety, or condition (this is the shop&apos;s sole responsibility)</li>
          <li>Service interruptions caused by WhatsApp/Meta infrastructure, internet connectivity, or third-party providers</li>
          <li>Any indirect, incidental, or consequential damages arising from use of the Service</li>
          <li>Force majeure events including natural disasters, government actions, or pandemics</li>
        </ul>
        <div className="warning-box">
          <p className="!mb-0">
            The Service is provided <strong>&quot;as is&quot;</strong> without warranties of any kind, express or implied.
          </p>
        </div>
      </section>

      <section id="independent-businesses" className="section-block">
        <h2>11. Independent Businesses</h2>
        <p>
          Each shop using Groovia is an <strong>independent business</strong>. Nothing in these Terms creates a partnership, agency, franchise, or employment relationship between Groovia and any shop.
        </p>
        <p>
          Shops are solely responsible for their business operations, product quality, customer service, licensing, and compliance with applicable laws.
        </p>
      </section>

      <section id="termination" className="section-block">
        <h2>12. Termination</h2>
        <p>
          Groovia may suspend or terminate access to the Service for any user or shop that:
        </p>
        <ul>
          <li>Violates these Terms</li>
          <li>Misuses the platform</li>
          <li>Fails to pay applicable subscription fees</li>
          <li>Engages in fraudulent or illegal activities</li>
        </ul>
        <p>Termination may occur with or without notice, at Groovia&apos;s discretion.</p>
        <p>
          Upon termination:
        </p>
        <ul>
          <li>Access to the Service will cease</li>
          <li>Data will be retained per our <a href="/privacy-policy">Privacy Policy</a></li>
          <li>Outstanding fees remain payable</li>
        </ul>
      </section>

      <section id="changes-terms" className="section-block">
        <h2>13. Changes to These Terms</h2>
        <p>
          We may update these Terms from time to time. Continued use of the Service after changes are posted constitutes acceptance of the updated Terms.
        </p>
        <p>
          For material changes, we will notify registered users via email at least 15 days before the changes take effect.
        </p>
      </section>

      <section id="governing-law" className="section-block">
        <h2>14. Governing Law</h2>
        <p>
          These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in <strong>Ahmedabad, Gujarat, India</strong>.
        </p>
      </section>

      <section id="contact-terms" className="section-block">
        <h2>15. Contact Us</h2>
        <div className="highlight-box">
          <p className="!mb-2"><strong>Groovia</strong></p>
          <p className="!mb-2">Ahmedabad, Gujarat, India</p>
          <p className="!mb-2"><strong>Contact:</strong> <a href="/contact">Contact Groovia</a></p>
          <p className="!mb-0"><strong>Phone:</strong> <a href="tel:+917016191861">+91 70161 91861</a></p>
        </div>

        <div className="highlight-box mt-6">
          <p className="!mb-0">
            <strong>Thank you for choosing Groovia.</strong> We are committed to providing you with a reliable and honest platform to grow your local business.
          </p>
        </div>
      </section>
    </LegalLayout>
  );
}
