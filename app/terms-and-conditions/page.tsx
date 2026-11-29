import { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Platform Terms for all WECOLAX users.",
};

export default function TermsAndConditionsPage() {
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
            <Link href="/privacy-policy" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors no-underline">
              Privacy Policy
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </Link>
          </div>
          <h1 className="font-heading font-700 text-4xl tracking-tight mb-2">Terms & Conditions</h1>
          <p className="text-muted-foreground mb-8">Effective Date: August 2026</p>
          
          <p>
            These Terms & Conditions govern access to and use of WECOLAX, a marketplace that connects Businesses with Creators and other content professionals for paid content-production services. By registering, accessing the platform, posting a request, accepting a Booking, or otherwise using WECOLAX, you agree to these Terms.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">1. Definitions</h2>
          <p>
            "WECOLAX", "we", "us" and "our" mean the WECOLAX platform and the company legally operating it. "Business" means a business, brand, agency or organisation using WECOLAX to request content services. "Creator" means a creator, videographer, photographer, editor, UGC creator, voice artist, drone operator or other content professional using WECOLAX. "Booking" means a confirmed paid project. "Collaboration Terms" means the project-specific terms approved by both the Business and Creator.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">2. Eligibility & Accounts</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Users must be at least 18 years old and legally able to enter a binding agreement.</li>
            <li>Users must provide accurate information and keep account information reasonably current.</li>
            <li>Users are responsible for their account credentials and activity.</li>
            <li>Impersonation, fake profiles and misleading portfolio information are prohibited.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">3. WECOLAX Marketplace</h2>
          <p>
            <strong className="text-foreground">WECOLAX provides marketplace technology and transaction support. WECOLAX is not the employer, agent, partner or joint venture of any Creator or Business.</strong> Creators act as independent service providers. WECOLAX may recommend Creators based on information such as location, service, portfolio, price, availability, ratings and platform performance.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">4. Collaboration Agreement</h2>
          <p>
            Before work begins, the Business and Creator must both approve the Collaboration Terms shown through WECOLAX, including scope, price, deliverables, deadline, revisions, usage rights and other material conditions. <strong className="text-foreground">The Booking becomes confirmed after both parties approve the Collaboration Terms and the Business completes the required payment.</strong>
          </p>
          <p>
            Neither party should materially change the approved scope without the other party's approval. Material changes may require an additional fee and a revised Collaboration Agreement.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">5. Payment & Funds</h2>
          <p>
            The Business pays the applicable Creator service price plus the WECOLAX platform/service fee shown before checkout. WECOLAX may use a third-party payment provider or marketplace settlement service to receive funds and release the Creator's payout after completion and approval, subject to disputes, refunds, chargebacks and lawful adjustments.
          </p>
          <p className="bg-primary/5 text-foreground p-4 rounded-lg border border-primary/20 mt-4">
            <strong className="text-primary font-bold">WECOLAX's initial platform/service fee is 5% paid by the Business</strong> and may be changed with notice. Creator pricing and any other applicable charges will be displayed before confirmation.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">6. Delivery, Approval & Release</h2>
          <p>
            The Creator submits the agreed deliverables through WECOLAX. The Business may approve the delivery, request the included revisions, or raise a material issue. <strong className="text-foreground">Once the project is approved by the Business, WECOLAX will release the Creator's payout.</strong> If both parties confirm completion through WECOLAX, the project may be marked completed and payment released.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">7. Cancellation & Refunds</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Before Creator acceptance:</strong> a Business may normally cancel for a full refund, subject to disclosed payment-provider charges.</li>
            <li><strong>After acceptance but before work begins:</strong> cancellation/refund is considered based on timing, preparation already completed and the Collaboration Terms.</li>
            <li><strong>After work begins:</strong> refunds are not automatically guaranteed and may be partial or unavailable unless WECOLAX determines otherwise.</li>
            <li>A Creator cancellation, no-show or material failure may lead to replacement, partial refund or full refund depending on the circumstances.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">8. Revisions & Scope Changes</h2>
          <p>
            Unless the Collaboration Terms provide otherwise, up to two reasonable revisions are included. Additional revisions or material changes to deliverables, usage, deadlines or production requirements may require an additional fee and mutual approval.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">9. Content Rights</h2>
          <p>
            Unless the Collaboration Terms state otherwise, after full payment the Business receives the agreed rights to use the final commissioned deliverables for the agreed purpose. Creators retain rights in their pre-existing tools, methods and materials. Portfolio use is permitted unless the project is marked confidential/private or otherwise restricted in the Collaboration Terms.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">10. Communication & Off-Platform Bypass</h2>
          <p className="bg-destructive/5 text-foreground p-4 rounded-lg border border-destructive/20 mb-4">
            <strong className="text-destructive font-bold">Booking-related communication and payments MUST remain on WECOLAX.</strong> Users must not intentionally move a WECOLAX-discovered Booking or related work off-platform to avoid platform fees or protections. WECOLAX may restrict, suspend or terminate accounts and take other lawful measures for material or repeated bypassing.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">11. Prohibited Use</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Illegal, fraudulent or deceptive activity.</li>
            <li>Unlawful adult/sexual services or prohibited sexual content.</li>
            <li>Unlawful gambling, financial fraud, scams or impersonation.</li>
            <li>Weapons, trafficking or other unlawful harmful activity.</li>
            <li>Copyright, trademark, privacy or publicity infringement.</li>
            <li>Harassment, threats, hateful or abusive conduct.</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-10 mb-4">12. Disputes & Platform Review</h2>
          <p>
            WECOLAX may review the approved Collaboration Terms, brief, messages, files, delivery records, ratings and other relevant evidence. WECOLAX may require revision, replacement, partial refund, full refund, payout delay or release, or another reasonable marketplace remedy. Users retain any rights or remedies that cannot lawfully be excluded.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">13. Suspension & Termination</h2>
          <p>
            WECOLAX may suspend or terminate accounts for fraud, abuse, fake information, repeated cancellations/no-shows, non-payment, serious quality failures, intellectual-property infringement, bypassing, security risks or material breach of these Terms.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">14. Liability</h2>
          <p>
            WECOLAX provides marketplace technology and transaction support and does not guarantee a Creator's commercial result, audience reach, sales, engagement or business outcome. Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited under applicable law.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">15. Privacy</h2>
          <p>
            WECOLAX's collection and use of personal data is governed by the separate WECOLAX Privacy Policy, which forms part of the platform's legal framework.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">16. Changes & Governing Law</h2>
          <p>
            WECOLAX may update these Terms from time to time and may communicate material changes through the platform or another reasonable method. These Terms are governed by the laws of India.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-4">17. Contact</h2>
          <ul className="list-none space-y-1">
            <li><strong>Support:</strong> contact@wecolax.com</li>
            <li><strong>Website:</strong> https://wecolax.com</li>
            <li><strong>Registered Office:</strong> [Insert Address]</li>
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
