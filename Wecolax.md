# WECOLAX
## Complete Product Development Proposal
### From Onboarding Website to Full-Scale Collaboration Marketplace

**Website:** https://wecolax.com  
**Product:** Wecolax Marketplace  
**Document Type:** Product Strategy, Functional Requirements & Technical Development Proposal  
**Vision:** Create. Collaborate. Grow.

---

# 1. Executive Summary

Wecolax is a two-sided professional collaboration marketplace designed to connect businesses with skilled professionals.

The platform allows businesses, brands, startups and agencies to publish work requirements and discover suitable professionals. Professionals can explore opportunities, submit applications, communicate with businesses, agree on project terms, complete work and receive payments through a structured payment workflow.

Wecolax aims to bring the entire collaboration lifecycle into one platform.

Instead of businesses searching across multiple platforms for individual services, Wecolax provides a centralized environment for:

- Discovering professionals.
- Publishing project requirements.
- Managing applications.
- Selecting the right talent.
- Establishing project agreements.
- Securing payments.
- Communicating and sharing files.
- Managing project execution.
- Submitting and approving deliverables.
- Releasing professional payments.

**The ultimate objective is to transform Wecolax from an onboarding website into a complete, scalable collaboration marketplace.**

# 2. Product Vision

### One platform. Two sides. One complete collaboration experience.

Wecolax serves two primary user groups.

**A. Businesses / Brands**

Businesses use Wecolax when they need someone to complete a specific task, service or project.

Examples:
- A business needs a website.
- A brand needs promotional content.
- A startup needs a UI/UX designer.
- A company needs a photographer.
- An agency needs a video editor.
- An e-commerce business needs marketing support.

**B. Professionals / Service Providers**

Professionals use Wecolax to discover opportunities, showcase their capabilities and work with businesses.

Professional categories include:
- Content creators and influencers.
- Graphic designers.
- UI/UX designers.
- Frontend and backend developers.
- Photographers.
- Video editors.
- Digital marketers.
- Social media managers.
- Copywriters.
- Consultants.
- Freelancers.
- Creative and professional agencies.

Wecolax should not be restricted to creators or influencers. It should support a broad range of professional services.

# 3. Existing Website to Software Transformation

The current Wecolax website will become the public-facing entry point to the complete platform.

### Current state

- Wecolax branding and logo.
- Domain and website.
- Product introduction.
- Onboarding experience.
- Business and professional entry points.

### Proposed state

A complete application with the following ecosystem:

| Application area | Purpose |
|---|---|
| Public Website | Introduce Wecolax and attract users |
| Authentication | Registration, login and account security |
| Onboarding | Collect user and business information |
| Business Dashboard | Manage requirements and projects |
| Professional Dashboard | Discover opportunities and manage work |
| Marketplace | Discover professionals and requirements |
| Messaging | Business-professional communication |
| Agreements | Define project terms |
| Payment System | Secure payment and settlement workflow |
| Project Workspace | Execute and manage projects |
| Notifications | Real-time activity updates |
| Admin Dashboard | Manage the entire platform |

# 4. User Roles and Permissions

Wecolax will initially support three primary roles.

### 4.1 Business

Can:
- Create and manage a business profile.
- Publish requirements.
- Edit or close requirements.
- Discover professionals.
- Review applications.
- Shortlist applicants.
- Select professionals.
- Communicate with professionals.
- Create and accept project agreements.
- Make project payments.
- Monitor project progress.
- Review submitted deliverables.
- Request revisions according to agreements.
- Approve completed work.
- Raise disputes.
- Review completed projects.

### 4.2 Professional

Can:
- Create and manage a professional profile.
- Select professional categories.
- Add skills and experience.
- Upload portfolio projects.
- Add social and external portfolio links.
- Discover business requirements.
- Apply for projects.
- Submit proposals.
- Manage applications.
- Communicate with businesses.
- Review and accept agreements.
- Access project workspaces.
- Upload deliverables.
- Submit completed work.
- Request payment release where applicable.
- Track payment and project history.

### 4.3 Administrator

Can:
- Manage user accounts.
- Review reported users.
- Manage business accounts.
- Manage professional accounts.
- Review requirements and applications.
- Moderate platform content.
- Monitor active projects.
- Monitor payment transactions and settlement statuses.
- Manage disputes.
- Process permitted refunds through payment provider workflows.
- Manage platform categories.
- Manage platform settings.
- Review analytics and reports.
- Manage support requests.

Administrators must have role-based permissions and an audit trail for sensitive actions.

# 5. Complete Application Structure

## 5.1 Public Website

The existing onboarding website will evolve into the public marketing website.

Proposed pages:

- Home
- How It Works
- For Businesses
- For Professionals
- Professional Categories
- About Wecolax
- FAQ
- Contact
- Terms and Conditions
- Privacy Policy
- Refund and Cancellation Policy
- Login
- Register

Primary calls to action:

- Join as a Business.
- Join as a Professional.
- Explore Opportunities.

## 5.2 Authentication System

Implement a complete authentication system.

Features:
- Email registration.
- Email verification.
- Login and logout.
- Forgot password.
- Password reset.
- JWT-based authentication.
- Refresh token handling.
- Protected routes.
- Role-based authorization.
- Session management.
- Account deactivation.
- Secure password hashing.

Potential future enhancements:
- Google authentication.
- Apple authentication.
- Two-factor authentication.

A user should be able to access the appropriate dashboard based on their account type and permissions.

## 5.3 Onboarding System

Onboarding should collect the information required to personalize the platform.

### Business onboarding

**Step 1 — Account information**
- Full name.
- Email.
- Password.
- Contact details.

**Step 2 — Business information**
- Business name.
- Business type.
- Industry.
- Website.
- Business logo.
- Location.

**Step 3 — Requirements and interests**
- What services are you looking for?
- Preferred professional categories.
- Typical project budget.
- Collaboration preferences.

**Step 4 — Profile completion**

Show onboarding progress and allow users to complete optional information later.

### Professional onboarding

**Step 1 — Basic information**
- Full name.
- Professional display name.
- Email.
- Profile image.
- Location.

**Step 2 — Professional identity**
- Professional category.
- Specializations.
- Skills.
- Experience level.

**Step 3 — Portfolio**
- Previous projects.
- Portfolio images.
- External links.
- Case studies.
- Social profiles (optional).

**Step 4 — Work preferences**
- Availability.
- Preferred project types.
- Expected budget or pricing.
- Working preferences.

**Step 5 — Profile completion**

Display profile completion progress and provide a preview of the public professional profile.

Instagram or other social integrations should remain optional rather than mandatory onboarding requirements.

# 6. Business Dashboard

The Business Dashboard is the main workspace for business accounts.

### Dashboard overview

Display:
- Total requirements.
- Active requirements.
- Total applications.
- Shortlisted professionals.
- Active projects.
- Completed projects.
- Pending reviews.
- Payment overview.

### Dashboard navigation

1. Overview
2. My Requirements
3. Discover Professionals
4. Applications
5. Shortlist
6. Active Projects
7. Messages
8. Agreements
9. Payments
10. Notifications
11. Business Profile
12. Settings

### Requirement management

Businesses should be able to create requirements through a structured form.

Requirement fields:

- Requirement title.
- Description.
- Professional category.
- Required skills.
- Deliverables.
- Budget.
- Budget type.
- Deadline.
- Expected project duration.
- Experience requirements.
- Reference files.
- Additional instructions.

Budget types:
- Fixed price.
- Hourly.
- Negotiable.

Requirement statuses:

DRAFT → OPEN → REVIEWING → IN_PROGRESS → COMPLETED

Additional statuses:
- PAUSED.
- CANCELLED.
- CLOSED.

Businesses should be able to edit, duplicate, pause and close their requirements based on their status and active agreements.

# 7. Professional Dashboard

The Professional Dashboard is the central workspace for discovering and managing opportunities.

### Dashboard overview

Display:
- Profile completion.
- Recommended requirements.
- New opportunities.
- Total applications.
- Shortlisted applications.
- Active projects.
- Completed projects.
- Pending payments.
- Earnings overview.

### Dashboard navigation

1. Overview
2. Discover Requirements
3. My Applications
4. Shortlisted
5. Active Projects
6. Messages
7. Agreements
8. Earnings & Payments
9. Portfolio
10. Profile
11. Notifications
12. Settings

### Requirement discovery

Professionals should be able to discover requirements through:

- Search.
- Categories.
- Skills.
- Budget range.
- Project type.
- Experience level.
- Location, where relevant.
- Deadline.
- Recently published.
- Recommended requirements.

### Application submission

An application should include:

- Proposal message.
- Relevant skills.
- Previous work examples.
- Proposed price.
- Estimated delivery time.
- Additional information.

Application statuses:

SUBMITTED → UNDER_REVIEW → SHORTLISTED → SELECTED

Other possible outcomes:
- REJECTED.
- WITHDRAWN.
- EXPIRED.

A professional should receive notifications whenever their application status changes.

# 8. Professional Profiles and Portfolio

Every professional should have a public profile.

Profile sections:

- Profile photo.
- Display name.
- Professional headline.
- About section.
- Categories.
- Skills.
- Experience.
- Portfolio.
- Previous projects.
- Client reviews.
- Availability.
- Pricing preferences.
- Social links.
- Verification status.

### Portfolio management

Professionals should be able to:

- Create portfolio entries.
- Upload project images.
- Add project descriptions.
- Add service categories.
- Attach external project URLs.
- Edit and delete entries.
- Choose which projects appear publicly.

Important distinction:

**Portfolio = What I have done.**

**Requirement = What a business needs someone to do.**

These must remain separate concepts throughout the application.

# 9. Application and Selection System

This module manages the relationship between a business requirement and interested professionals.

### Business workflow

1. Business publishes a requirement.
2. Professionals discover it.
3. Professionals submit applications.
4. Business reviews applications.
5. Business shortlists suitable applicants.
6. Business selects one professional.
7. The selected professional receives an invitation or selection notification.
8. Both sides proceed to discussion and agreement.

### Application management features

- Application listing.
- Applicant profile preview.
- Proposal details.
- Portfolio preview.
- Shortlisting.
- Application status updates.
- Selection and rejection.
- Application withdrawal.
- Notification delivery.

Selection should not automatically start paid work. A formal agreement and required payment confirmation must be completed first.

# 10. Messaging and Communication

Wecolax should provide an internal communication system.

Features:
- One-to-one messaging.
- Conversations linked to requirements and projects.
- Real-time message delivery.
- Read receipts.
- Typing indicators.
- File attachments.
- Image sharing.
- Message timestamps.
- Conversation history.
- Unread message counts.
- Message notifications.

Suggested technology:
- Socket.IO.
- Persistent PostgreSQL message storage.
- Secure file storage.

### Important product rule

Chat is the communication layer, not the authoritative contract.

Final project terms must be recorded in the Agreement module.

# 11. Project Agreement System

This is one of the most important parts of Wecolax.

Before a project starts, both sides must agree on the work and its conditions.

### Agreement details

- Business information.
- Professional information.
- Project title.
- Requirement reference.
- Project description.
- Scope of work.
- Deliverables.
- Total agreed price.
- Payment schedule.
- Deadline.
- Number of revisions.
- Delivery format.
- Usage and ownership rights.
- Cancellation conditions.
- Other agreed terms.

### Agreement workflow

DRAFT → SENT → REVIEWED → ACCEPTED

Additional statuses:
- REVISION_REQUESTED.
- DECLINED.
- EXPIRED.
- CANCELLED.

Both parties must explicitly accept the final agreement.

Accepted agreements should be versioned and protected from silent modification. Any changes should create a revised agreement requiring the relevant parties' acceptance.

# 12. Payment Protection System

Wecolax should offer a structured payment workflow that protects both businesses and professionals.

### Core concept

**Business pays → Payment is secured through an approved payment arrangement → Professional completes work → Business approves → Payment is released.**

### Example

Project value: ₹10,000.

1. Business and professional agree to ₹10,000.
2. Business makes payment through the integrated provider.
3. Provider confirms the payment and applicable holding or settlement arrangement.
4. Wecolax records the payment as secured.
5. Professional starts work.
6. Professional submits deliverables.
7. Business reviews the delivery.
8. Business approves the work.
9. Wecolax requests the permitted release or transfer.
10. Professional receives the applicable payout.

### Payment statuses

- PENDING.
- PAYMENT_INITIATED.
- PAID.
- SECURED.
- RELEASE_PENDING.
- RELEASED.
- REFUND_PENDING.
- REFUNDED.
- FAILED.
- DISPUTED.

### Payment dashboard

Business:
- Total project spending.
- Secured payments.
- Pending payments.
- Released payments.
- Refund history.

Professional:
- Total earnings.
- Pending payouts.
- Available balance, where supported by the provider.
- Completed payouts.
- Payment history.

### Payment provider integration

Evaluate marketplace-compatible solutions such as:

- Razorpay Route.
- Cashfree Easy Split.

The chosen provider must confirm support for the intended holding, transfer, refund and settlement workflow.

**Important legal and financial requirement:** Wecolax must not independently collect and hold customer money in an ordinary company account while describing the arrangement as escrow. The payment structure, fund custody, settlement timing, KYC requirements and dispute process must be approved by the payment provider and reviewed for Indian regulatory compliance.

Wecolax should use the term **Payment Secured** in the interface until the underlying arrangement legally supports stronger escrow terminology.

# 13. Project Workspace

Every selected and agreed project should have a dedicated workspace.

The workspace is where actual work happens.

### Workspace sections

**1. Project Overview**
- Project details.
- Business information.
- Professional information.
- Agreement summary.
- Project status.
- Deadline.

**2. Task Management**
- Task creation.
- Task assignment.
- Task status.
- Due dates.
- Progress tracking.

**3. Files**
- Reference files.
- Uploaded documents.
- Work-in-progress files.
- Final deliverables.

**4. Discussions**
- Project-specific messages.
- Updates.
- Clarifications.
- Activity history.

**5. Deliverables**
- Submission history.
- Review status.
- Revision requests.
- Approval history.

**6. Payment**
- Agreed amount.
- Payment status.
- Release status.
- Relevant transaction history.

### Project statuses

- WAITING_FOR_AGREEMENT.
- WAITING_FOR_PAYMENT.
- READY_TO_START.
- IN_PROGRESS.
- SUBMITTED_FOR_REVIEW.
- REVISION_REQUESTED.
- APPROVED.
- COMPLETED.
- CANCELLED.
- DISPUTED.

# 14. Delivery, Review and Revision System

Professionals should be able to submit deliverables through the project workspace.

### Delivery workflow

1. Professional uploads the completed work.
2. Professional adds a delivery note.
3. Business receives a notification.
4. Business reviews the submission.
5. Business approves or requests revisions.
6. Professional completes agreed revisions.
7. Business approves the final delivery.
8. The applicable payment release workflow begins.

### Revision controls

The system should track:
- Agreed revision limit.
- Number of revisions used.
- Revision request description.
- Submission versions.
- Submission dates.
- Approval history.

This prevents unlimited or undefined revision expectations.

### Review and dispute protection

If a business does not respond within the agreed review period, Wecolax should have a defined escalation process.

If the parties disagree about the delivery, the project can enter a dispute workflow.

Payment release should not depend on an arbitrary unilateral action without appropriate safeguards.

# 15. Reviews and Ratings

After a project is completed, both sides can provide feedback.

### Business reviews professional

- Work quality.
- Communication.
- Professionalism.
- Timeliness.
- Overall experience.

### Professional reviews business

- Communication.
- Clarity of requirements.
- Professionalism.
- Payment experience.
- Overall experience.

Features:
- Star ratings.
- Written feedback.
- Review history.
- Report inappropriate reviews.
- Admin moderation.

Only eligible completed collaborations should generate reviews.

# 16. Notifications System

Notifications should keep both user groups informed.

Events include:

- New application.
- Application shortlisted.
- Application selected.
- Application rejected.
- New message.
- New agreement.
- Agreement accepted.
- Payment confirmed.
- Project started.
- Deadline approaching.
- Deliverable submitted.
- Revision requested.
- Work approved.
- Payment release initiated.
- Payment completed.
- Dispute created.
- Dispute updated.

Notification channels:
- In-app notifications.
- Email notifications.
- Optional push notifications.

Real-time updates can be implemented using Socket.IO.

# 17. Admin Dashboard and Platform Management

The admin panel will be the central control system for Wecolax.

### Admin overview

- Total registered users.
- Business accounts.
- Professional accounts.
- Active requirements.
- Total applications.
- Active projects.
- Completed projects.
- Payment volume.
- Platform revenue.
- Pending disputes.
- Reported accounts.

### Admin modules

1. Dashboard Analytics.
2. User Management.
3. Business Management.
4. Professional Management.
5. Requirement Management.
6. Application Management.
7. Project Management.
8. Payment Monitoring.
9. Dispute Management.
10. Reviews and Reports.
11. Category Management.
12. Content Management.
13. Notifications.
14. Support Management.
15. Platform Settings.
16. Audit Logs.

Admin access must use strict permission controls.

Sensitive actions such as payment adjustments, refunds and dispute decisions should be recorded in audit logs.

# 18. Dispute and Resolution System

A reliable marketplace requires a dispute process.

Potential dispute reasons:
- Work not delivered.
- Deliverables do not match the agreement.
- Business is not responding.
- Professional is not responding.
- Payment issue.
- Cancellation disagreement.
- Intellectual property disagreement.
- Other agreement-related issues.

### Dispute workflow

1. One party raises a dispute.
2. Project status changes to DISPUTED.
3. Both parties can submit explanations and evidence.
4. Admin or an authorized resolution process reviews the case.
5. The outcome is recorded.
6. The payment provider processes the permitted release or refund action.

Wecolax must define dispute timelines and evidence requirements before public launch.

# 19. Search and Recommendation System

The marketplace should make it easy for users to find relevant opportunities and professionals.

### Professional discovery

Filters:
- Category.
- Skills.
- Experience.
- Budget.
- Rating.
- Availability.
- Location.
- Verified status.

### Requirement discovery

Filters:
- Category.
- Required skills.
- Budget.
- Project type.
- Deadline.
- Experience level.
- Recently published.

### Future recommendation system

- Recommended professionals for each requirement.
- Recommended requirements for each professional.
- Skill-based matching.
- Personalized discovery.
- Search relevance ranking.

Initially, use transparent rules-based matching. AI-powered matching can be introduced after sufficient quality data is available.

# 20. Revenue Model

Wecolax can generate revenue through multiple channels.

### Proposed monetization

**1. Transaction Commission**

Wecolax earns an agreed percentage or fee on eligible completed transactions.

**2. Professional Subscription**

Optional premium plans for professionals.

Potential benefits:
- Enhanced profile visibility.
- Additional portfolio features.
- Advanced analytics.
- Additional application tools.

**3. Business Subscription**

Optional business plans.

Potential benefits:
- Advanced requirement management.
- Team access.
- Multiple active projects.
- Business analytics.
- Priority support.

**4. Featured Listings**

Paid visibility for eligible business requirements or professional profiles.

**5. Enterprise Plans**

Custom marketplace and collaboration features for larger organizations.

Monetization should be introduced carefully. The initial priority is building trust, acquiring users and establishing successful collaborations.

# 21. Technical Architecture

The proposed architecture builds on the existing technology direction.

### Frontend

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- shadcn/ui.
- Zustand for client-side state where appropriate.
- TanStack Query for server state.
- React Hook Form.
- Zod validation.

### Backend

- Node.js.
- Express.js.
- TypeScript.
- REST API.
- JWT authentication.
- Socket.IO.

### Database

- PostgreSQL.
- Neon PostgreSQL.
- Prisma ORM.

### Infrastructure

- Vercel or an appropriate frontend hosting environment.
- AWS for backend and supporting infrastructure where required.
- Object storage for user files and project deliverables.
- Cloudflare for DNS, security and caching.
- GitHub Actions for CI/CD.

### External integrations

- Payment provider.
- Email service.
- File storage.
- Optional social authentication.
- Optional analytics.
- Optional push notification service.

### Architecture principle

Keep business logic on the backend.

The frontend should never be trusted to:
- Confirm payments.
- Approve unauthorized transactions.
- Change project ownership.
- Release funds.
- Modify protected agreement terms.
- Override role permissions.

Payment status changes must be verified through authenticated provider webhooks and server-side transaction reconciliation.

# 22. Proposed Database Design

The database should reuse existing User and Creator models where possible instead of duplicating them.

The following is a proposed domain model, not a requirement to create every model independently.

### Identity and accounts

- User.
- BusinessProfile.
- ProfessionalProfile.
- Role.
- UserSession.
- Verification.

### Professional data

- ProfessionalCategory.
- Skill.
- ProfessionalSkill.
- Portfolio.
- PortfolioItem.
- Availability.

### Requirements and applications

- Requirement.
- RequirementSkill.
- RequirementAttachment.
- Application.
- ApplicationAttachment.
- Shortlist.

### Collaboration

- Conversation.
- ConversationParticipant.
- Message.
- MessageAttachment.

### Agreements

- Agreement.
- AgreementVersion.
- AgreementAcceptance.

### Projects

- Project.
- ProjectMember.
- ProjectTask.
- ProjectFile.
- Deliverable.
- DeliverableVersion.
- RevisionRequest.
- ProjectActivity.

### Payments

- Payment.
- PaymentTransaction.
- PaymentTransfer.
- Refund.
- Payout.
- PaymentWebhookEvent.
- Dispute.

### Platform operations

- Notification.
- Review.
- Report.
- SupportTicket.
- AdminAuditLog.
- PlatformSetting.

All financial records should be designed for traceability, idempotent processing and reliable reconciliation.

# 23. Security and Reliability

Security must be implemented from the beginning.

Required measures:

- Password hashing.
- JWT and refresh token security.
- Role-based access control.
- Resource ownership validation.
- Input validation.
- Rate limiting.
- Secure file uploads.
- File type and size validation.
- Protection against unauthorized file access.
- Webhook signature verification.
- Idempotent payment processing.
- Database transactions.
- Audit logging.
- Backup and recovery.
- Error monitoring.
- API documentation.
- Production environment separation.

Sensitive user information and financial records must have appropriate access restrictions.

# 24. Development Roadmap

The project should be developed in structured phases.

## Phase 1 — Foundation and Authentication

Priority: Critical

Deliverables:
- Project architecture.
- Database foundation.
- Authentication.
- Authorization.
- User roles.
- Business onboarding.
- Professional onboarding.
- Profile management.
- Dashboard layouts.

**Milestone:** Both account types can register, log in and manage their profiles.

## Phase 2 — Marketplace Core

Priority: Critical

Deliverables:
- Requirement creation.
- Requirement management.
- Professional discovery.
- Requirement discovery.
- Search and filtering.
- Application submission.
- Application management.
- Shortlisting.
- Professional selection.

**Milestone:** Businesses can publish requirements and professionals can apply.

## Phase 3 — Communication and Agreements

Priority: High

Deliverables:
- Messaging.
- Real-time updates.
- File attachments.
- Agreement creation.
- Agreement versioning.
- Agreement acceptance.
- Project initiation.

**Milestone:** Both parties can communicate and formally agree on project terms.

## Phase 4 — Project Workspace

Priority: High

Deliverables:
- Project workspace.
- Task management.
- File management.
- Project activity.
- Deliverable submissions.
- Revision management.
- Review and approval.

**Milestone:** Businesses and professionals can execute projects inside Wecolax.

## Phase 5 — Payment Protection

Priority: Critical for paid-project launch

Deliverables:
- Payment provider integration.
- Payment initiation.
- Provider webhook handling.
- Payment status tracking.
- Supported settlement and transfer workflow.
- Refund workflow.
- Payout tracking.
- Transaction history.
- Payment reconciliation.

**Milestone:** The platform can process eligible project payments through an approved marketplace payment arrangement.

This phase depends on provider approval, KYC requirements and legal review.

## Phase 6 — Admin and Platform Operations

Priority: High

Deliverables:
- Admin dashboard.
- User management.
- Requirement moderation.
- Project monitoring.
- Payment monitoring.
- Dispute management.
- Reports.
- Audit logs.

**Milestone:** Wecolax administrators can operate and monitor the platform.

## Phase 7 — Testing and Production Launch

Deliverables:
- Functional testing.
- Integration testing.
- Payment testing.
- Security testing.
- Performance testing.
- Mobile responsiveness.
- Error monitoring.
- Production deployment.
- Backup configuration.
- Launch preparation.

**Milestone:** Wecolax is ready for controlled production onboarding.

# 25. MVP Scope and Future Enhancements

The first release should focus on the essential collaboration lifecycle.

### MVP — Must Have

- Authentication.
- Business profiles.
- Professional profiles.
- Onboarding.
- Requirement posting.
- Requirement discovery.
- Professional discovery.
- Applications.
- Shortlisting and selection.
- Messaging.
- Agreements.
- Project workspace.
- Deliverable submission.
- Review and approval.
- Payment workflow.
- Admin dashboard.
- Notifications.

### Version 2 — Growth Features

- Advanced recommendations.
- Subscription plans.
- Advanced analytics.
- Team accounts.
- Milestone-based payments.
- Advanced search.
- Featured profiles.
- Featured requirements.
- Mobile application.
- Advanced reporting.

### Version 3 — Advanced Marketplace

- AI-powered matching.
- AI proposal assistance.
- AI project summaries.
- Automated workflow recommendations.
- Advanced business analytics.
- Enterprise collaboration.
- International marketplace support, subject to payment and regulatory availability.

# 26. UX and Design Direction

Wecolax should maintain a premium, minimal and professional identity.

### Brand identity

Light mode:
- White background.
- Black typography.
- Subtle gray surfaces.

Dark mode:
- Black background.
- White typography.
- Refined dark-gray surfaces.

### Design principles

- Minimal visual clutter.
- Clear information hierarchy.
- Premium typography.
- Consistent spacing.
- Smooth interactions.
- Responsive layouts.
- Accessible components.
- Consistent interaction patterns.
- Strong empty states.
- Clear loading and error states.
- Professional dashboard experience.

Business and professional dashboards can share a design system while maintaining separate navigation and workflows.

Avoid making the product look like a generic freelancer listing website. The experience should communicate trust, structured collaboration and professional execution.

# 27. Important Business and Product Rules

The following rules should guide implementation.

1. A professional portfolio must remain separate from a business requirement.
2. A requirement can receive multiple applications.
3. A business selects the professional.
4. A project cannot begin as a paid project until the required agreement and payment conditions are satisfied.
5. The accepted agreement is the authoritative source for project scope and terms.
6. Both parties must have access to relevant project information.
7. Deliverables must have submission history.
8. Revisions must follow agreed terms.
9. Payment release must follow the approved provider workflow.
10. Disputes must have a documented resolution process.
11. Financial actions must be auditable.
12. Users must only access resources they are authorized to access.
13. Administrative actions must be permission-controlled.
14. Users must receive notifications for important workflow changes.

# 28. Success Metrics

Wecolax should measure both marketplace growth and successful collaboration.

### Acquisition

- Registered businesses.
- Registered professionals.
- Onboarding completion rate.
- Profile completion rate.

### Marketplace activity

- Published requirements.
- Applications per requirement.
- Application-to-selection conversion.
- Active projects.
- Time to first suitable application.

### Collaboration

- Agreement acceptance rate.
- Project completion rate.
- On-time delivery rate.
- Revision rate.
- Dispute rate.

### Financial

- Total transaction volume.
- Completed transaction volume.
- Platform revenue.
- Refund rate.
- Successful payout rate.

### Retention

- Repeat business customers.
- Returning professionals.
- Repeat collaborations.
- Monthly active users.

# 29. Initial Development Priorities

To avoid unnecessary complexity, development should follow this order:

**First:** Establish the architecture, authentication and user roles.

**Second:** Complete business and professional profiles.

**Third:** Build requirements and applications.

**Fourth:** Implement messaging and agreements.

**Fifth:** Build the project workspace and delivery lifecycle.

**Sixth:** Integrate the approved payment workflow.

**Seventh:** Complete administration, security and production readiness.

The development team should maintain working software at the end of each phase rather than attempting to build every module simultaneously.

# 30. Final Product Goal

Wecolax should not become another platform where businesses simply post jobs and professionals send proposals.

It should become a structured collaboration environment.

A business should be able to enter Wecolax with a requirement and leave with completed work.

A professional should be able to enter Wecolax with their skills and leave with real opportunities, completed projects and earnings.

Every stage should be connected:

**Discover → Apply → Select → Agree → Secure Payment → Collaborate → Deliver → Approve → Get Paid.**

---

# WECOLAX

**Create. Collaborate. Grow.**

*Connecting businesses with the right professionals.*

Website: https://wecolax.com

**The vision is to make professional collaboration simpler, safer and more transparent — from the first connection to the final delivery.**