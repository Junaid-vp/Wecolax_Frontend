import { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How WECOLAX handles personal data.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-32 pb-20 px-5">
        <div className="max-w-3xl mx-auto prose prose-neutral dark:prose-invert">
          <div className="flex items-center justify-between mb-8">
            <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors no-underline">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                <path d="m15 18-6-6 6-6"/>
              </svg>
              Back to Home
            </Link>
            <Link href="/terms-and-conditions" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors no-underline">
              Terms & Conditions
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </Link>
          </div>
          <h1 className="font-heading font-700 text-4xl tracking-tight mb-2">Privacy Policy</h1>
          <p className="text-muted-foreground mb-8">Effective Date: August 2026</p>
          
          <p>
            This Privacy Policy explains how WECOLAX collects, uses, stores, shares and protects personal data when you use our website, application, marketplace, communications or related services.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">1. Who This Policy Applies To</h2>
          <p>This Policy applies to Businesses, Creators, visitors and other users of WECOLAX.</p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">2. Information We Collect</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Account information</strong> such as name, email address, phone number, login information and profile details.</li>
            <li><strong>Business information</strong> such as business name, category, location, website/social links and booking information.</li>
            <li><strong>Creator information</strong> such as profile name, location, services, pricing, availability, portfolio and professional information.</li>
            <li><strong>Booking information</strong> such as briefs, approved Collaboration Terms, deliverables, messages, files, reviews, ratings and disputes.</li>
            <li><strong className="text-destructive font-bold">Payment and payout information</strong> necessary to process transactions. <span className="text-destructive underline decoration-destructive/30 underline-offset-2 font-medium">WECOLAX will NEVER request UPI PINs, OTPs, CVVs or banking passwords.</span></li>
            <li><strong>Technical information</strong> such as IP address, device/browser details, logs, cookies and usage analytics.</li>
            <li><strong>Information you provide</strong> to customer support or during disputes.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">3. How We Use Information</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Create and manage accounts.</li>
            <li>Match Businesses with suitable Creators and facilitate Bookings.</li>
            <li>Process payments, refunds, payouts and disputes.</li>
            <li>Manage project delivery, approvals, revisions and reviews.</li>
            <li>Provide customer support and service communications.</li>
            <li>Prevent fraud, abuse, impersonation and security incidents.</li>
            <li>Improve WECOLAX, marketplace matching, security and user experience.</li>
            <li>Send marketing communications where permitted and provide opt-out options.</li>
            <li>Comply with applicable legal, tax, accounting and regulatory requirements.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">4. Marketplace Visibility</h2>
          <p>
            Some profile information may be visible to other users so the marketplace can function. This may include display name, professional category, city/area, portfolio, services, ratings, reviews and availability. Private credentials and payment authentication information are not intentionally displayed publicly.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">5. Payment Information</h2>
          <p className="bg-muted/50 text-foreground p-4 rounded-lg border border-border mt-4">
            WECOLAX may use third-party payment gateways, marketplace settlement services and payout providers. Those providers may process payment information under their own terms and privacy policies. <strong className="text-destructive font-bold">WECOLAX does not and will not request UPI PINs, OTPs, card CVVs or banking passwords.</strong>
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">6. Sharing Information</h2>
          <p>
            WECOLAX may share personal data when reasonably necessary to operate the platform, including with payment processors, hosting/cloud providers, analytics and communication providers, customer-support providers, professional advisers, the Business/Creator on the other side of a Booking as needed to perform the service, or authorities where legally required. 
          </p>
          <p className="font-semibold text-primary mt-2">
            WECOLAX does not and will never sell personal data as a standalone business model.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">7. Content & Project Data</h2>
          <p>
            Portfolios, briefs, images, videos, documents, messages and other project content may be processed and stored to provide marketplace and project-management services. Content ownership and usage rights are governed by the applicable Terms and approved Collaboration Terms.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">8. Data Retention</h2>
          <p>
            WECOLAX retains personal data only for as long as reasonably necessary for account operation, bookings, payment/accounting records, dispute resolution, security, fraud prevention and legal obligations. Different data types may have different retention periods.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">9. User Requests & Deletion</h2>
          <p>
            Subject to applicable law, users may request correction, deletion/erasure or other available rights regarding their personal data. Some data may need to be retained for legal, tax, accounting, security, fraud-prevention or dispute purposes. Identity verification may be required before processing a request.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">10. Security</h2>
          <p>
            WECOLAX uses reasonable technical and organisational measures designed to protect personal data, including access controls, secure authentication, restricted administrative access and appropriate hosting/security practices. No online system can guarantee absolute security.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">11. Cookies & Analytics</h2>
          <p>
            WECOLAX may use essential cookies for login, security and core functionality, and analytics/performance tools to understand use and improve the platform. Optional marketing technologies, if used, will be handled according to applicable law and user choices.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">12. Third-Party Services & Links</h2>
          <p>
            WECOLAX may use third-party services such as payment, hosting, analytics, communications and security providers. Their processing may be governed by their own terms and privacy policies. Third-party websites linked from WECOLAX are not controlled by WECOLAX.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">13. Children</h2>
          <p>
            WECOLAX is intended for users aged 18 years and above and does not knowingly permit children under the applicable age to create marketplace accounts.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">14. International Processing</h2>
          <p>
            Some service providers may process data outside India. Where applicable, WECOLAX will use appropriate safeguards and comply with applicable Indian data-protection requirements.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">15. Indian Data Protection Law</h2>
          <p>
            WECOLAX intends to process personal data in accordance with applicable Indian privacy and data-protection law, including the Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025, to the extent applicable and in force. WECOLAX may update notices, consent mechanisms and processes as the legal framework is implemented.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">16. Privacy & Grievance Contact</h2>
          <ul className="list-none space-y-1">
            <li><strong>Privacy & Grievance Email:</strong> contact@wecolax.com</li>
            <li><strong>Support Email:</strong> contact@wecolax.com</li>
            <li><strong>Website:</strong> https://wecolax.com</li>
            <li><strong>Registered Office:</strong> [Insert Address]</li>
            <li><strong>Grievance Officer:</strong> [Insert Name]</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">17. Changes to this Policy</h2>
          <p>
            WECOLAX may update this Privacy Policy when its practices, services or legal obligations change. The latest version will show the effective date. Material changes may be communicated through the platform or another reasonable channel.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
