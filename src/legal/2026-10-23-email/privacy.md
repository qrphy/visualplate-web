# Privacy Policy

Version: 2026-10-23 · Effective: 23 October 2026

## 1. Controller and contact

Furkan Titiz, an individual developer based in Türkiye, is responsible for personal-data processing for Visual Plate. Privacy and support: visualplate800@gmail.com. Mailing address: Koyuncu Mah. Güzeloluk Cad. No: 348, Erdemli, Mersin 33730, Türkiye.

This Policy covers the Visual Plate app and its informational website. AI sharing, optional analytics and photo improvement have separate notices and choices. Accepting Terms or granting camera access does not enable these uses.

## 2. Information and purposes

| Information | Purpose |
|---|---|
| Account identifiers and information supplied by Sign in with Apple or Google, including an email or Apple relay address and, where Google supplies them, a profile name and profile-image URL | Create, authenticate and protect your account |
| Installation credentials, registered-device and session records | Authorize access, secure sessions and prevent allowance abuse |
| Menu text recognized on your device, language context, scan operation identifiers, dish results, history and saved items | Match dishes, return results and provide Library features |
| Successful unlocks, remaining allowance and billing-period records | Enforce free and paid allowances and avoid duplicate deductions |
| Apple transaction, renewal, product and subscription-verification records | Verify purchases, provide access and handle restoration, refunds and revocations |
| Network, request, error and security information, which can include IP addresses at service providers | Deliver and secure the service, rate-limit requests and investigate faults |
| Support and rights-request messages and attachments you choose to send | Respond, investigate complaints and resolve requests |
| Optional analytics events, only with permission and when analytics is enabled | Understand feature use and reliability; see the Analytics Notice |
| Optional sanitized menu-photo copies and linked recognition findings, only with permission | Controlled recognition review; see the Photo Improvement Notice |

For existing email/password accounts, Supabase Auth verifies the email address and password submitted through our sign-in service. We do not save the password on your iPhone or in our application database, and it is not sent to OpenAI or RevenueCat. Session credentials are stored securely on the device to keep you signed in. New accounts can be created with Apple or Google.

Apple handles payments. We do not receive your full payment-card number. You are not required to provide unrelated personal information in menu images or text. Without account or purchase information necessary for a requested feature, we may be unable to provide that feature. Declining the optional uses does not reduce core scanning, free dishes or your plan.

## 3. Camera, selected photos and device processing

Camera permission lets you capture a menu. The photo picker provides the image you select rather than general access to your photo library. You can manage camera permission in iOS Settings.

The current menu-scanning flow reads text on your device. The normal scan request sends candidate menu lines and language context to our server, not the menu photograph. The current flow does not send GPS coordinates or a destination-country value with that request. Photograph upload is a separate, optional improvement flow described below. This statement concerns the current menu scanner, not a promise that every device permission is a server transfer.

The scan can temporarily hold an image in app memory for processing. The optional improvement copy is re-encoded and server-sanitized to remove embedded metadata, including EXIF/GPS, before storage. This does not remove personal information visibly written or pictured in an image; avoid submitting it.

## 4. Catalog matching and AI

Our server first checks available catalog information. If an AI description is needed and you have granted the current AI-sharing permission, OpenAI receives the candidate menu-item text and any applicable country context to generate dish information. Our generation request does not include your account email, account identifier, full scan history or menu photograph. Do not include personal details in menu text.

OpenAI processes API requests under its applicable business terms and data controls. Its published default API policy does not use API content for model training unless the customer opts in, and allows abuse-monitoring retention generally up to 30 days, subject to exceptions. We do not promise zero retention or an account-specific regional-processing arrangement without verifying it. See https://developers.openai.com/api/docs/guides/your-data.

Permission to share with a third-party AI service is separate from optional analytics and photo improvement. Before your first eligible scan, the app offers an AI-sharing choice identifying the recipient and information sent. You can change this choice in Profile → Settings → Privacy settings. Without permission, catalog matching remains available, while AI-dependent results are unavailable. Turning AI sharing off on an offline iPhone stops new AI-enabled submissions there; queued server work cannot learn the withdrawal until it reconnects. Requests already sent to OpenAI cannot be recalled. General catalog facts may be reused independently of your private scan records; your account history and optional personal photo copies are not published in the shared catalog.

## 5. Optional choices

**Analytics:** When offered and enabled, PostHog receives a limited set of app events under a random, account-specific analytics identifier only after permission to the current notice. It is pseudonymous, not anonymous: Visual Plate associates it with your account to manage consent and deletion. It is not your account or device identifier. Event payloads exclude menu photos, menu text and email. See the Analytics Notice for network metadata and retention details. In the current reviewed configuration the project key is empty, so no optional analytics events are sent.

**Photo improvement:** If you opt in, a separate sanitized menu-photo copy and associated recognition results/findings can be used by authorized reviewers to evaluate OCR and dish matching. These copies stay in restricted storage, are not public and are not sent to an external AI provider for model training. Copies reach their retention deadline after 30 days, with earlier removal after withdrawal, rejection or account deletion. Scheduled cleanup runs every 15 minutes and retries failures. The Photo Improvement Notice explains the process.

Change these choices in Profile → Settings → Privacy settings. Permission starts only after it is saved by the server. Turning a choice off stops new optional collection on that iPhone immediately. If offline, the app retains the withdrawal request and retries; other devices cannot learn an offline change until it reaches the server. A changed notice may require a fresh choice. Withdrawal does not make earlier lawful processing unlawful.

## 6. Recipients and international processing

**Google sign-in:** You may create an account or sign in with Google instead of Apple. Google verifies your Google account and supplies identity tokens, your email address and basic profile information, which Supabase processes for account authentication. We do not request access to Gmail messages, contacts, Google Drive or your Google Photos library. Your in-app display name remains your chosen nickname. We do not send your dish scans, Library history or subscription details to Google as part of signing in. Google's sign-in service also processes the technical information needed to authenticate you under its own privacy policy: https://policies.google.com/privacy. Google may process information internationally. Signing out clears the app's Google SDK session; deleting your Visual Plate account removes our account data and does not delete your Google account. Different Apple and Google identities can represent separate Visual Plate accounts, especially when Apple Hide My Email is used; signing in with a different provider does not automatically transfer purchases or allowances.

**Subscriptions:** RevenueCat receives your account UUID and App Store purchase/renewal records to maintain subscription reporting and reconciliation. Apple continues to process payments; our server remains responsible for dish allowances. We do not send RevenueCat your name, email, menu photographs, menu text or Library history as customer attributes. Its SDK also processes the technical network and app/store information needed to provide the service. Automatic advertising-device-identifier collection and optional SDK diagnostics are disabled. Subscription reporting is separate from the optional product-analytics choice and is not used for advertising or cross-app tracking. When you delete your account, our server requests deletion of the corresponding RevenueCat customer record; provider deletion may complete asynchronously and temporary failures are retried. Deleting this record does not cancel your Apple subscription. RevenueCat privacy information: https://www.revenuecat.com/privacy-policy; processing terms: https://www.revenuecat.com/dpa.


We use Supabase for authentication, database, private file storage and backend functions; Apple for sign-in and App Store transactions; Google for optional Google sign-in; RevenueCat for subscription infrastructure and reporting; OpenAI for AI-dependent dish descriptions; and PostHog only for optional analytics when enabled. The informational website is hosted on Vercel, which necessarily processes request and network information to serve and secure pages. Google Gmail processes support, privacy and rights-request messages you elect to send to visualplate800@gmail.com. Necessary access may also be provided for legal duties, security incidents or rights disputes.

RevenueCat is a US-based provider; we do not claim its processing is confined to Europe. The current Supabase project is in Ireland. The developer accesses the service from Türkiye. The current OpenAI integration uses its standard API endpoint, without a verified Europe-only processing arrangement. Provider infrastructure, support or subprocessors may process information in other countries, including the United States; an Irish database does not mean all processing remains in Ireland. Contact us for information about applicable international-transfer arrangements. Required transfer safeguards must be in place for the relevant jurisdiction. A permission toggle or acceptance of these Terms is not a substitute for those arrangements.

We do not sell personal information or use the described data for cross-service targeted advertising. We do not run advertising SDKs in the described MVP. A third-party source link opens a service whose own privacy practices apply.

## 7. Legal bases

Where applicable, account management, requested scans, Library and purchase verification rely on performance of our contract with you; necessary and proportionate security and fraud prevention rely on legitimate interests; legally required records rely on legal obligations; and optional analytics, photo improvement and processing requiring permission rely on consent. We assess these bases under the applicable jurisdiction; consent is not required for every necessary service operation.

You can object to legitimate-interest processing or withdraw consent by contacting us, subject to applicable law. We do not use dish matching to make decisions producing legal or similarly significant effects about you.

## 8. Retention and deletion

| Category | Period or retention criterion |
|---|---|
| Menu photographs for the normal scan | Processed on device; not uploaded by the normal scan request |
| Account and Library information | Kept to provide access while the account is open, until you clear applicable history, remove an item or delete the account; subscription expiry alone does not remove unlocked results |
| Optional improvement copies and linked evaluations | 30-day deadline from receipt, followed by the next successful 15-minute cleanup run; earlier withdrawal, rejection or account deletion starts removal |
| Support and rights-request correspondence | Closed requests are scheduled to move to Trash after 12 months from the last action, on the next successful daily cleanup; Gmail then permanently deletes them after a further 30 days unless deleted sooner. Unresolved requests and justified legal/dispute holds are retained as necessary |
| Transient rate-limit windows in our database | Eligible for cleanup once older than one day |
| Purchase, allowance, consent and deletion evidence | Limited records needed for transaction reconciliation, refunds, security, demonstrating choices or legal claims; reviewed against applicable legal obligations and dispute periods |
| Provider technical logs and backup copies | Provider-specific logging and backup cycles, access restrictions and applicable legal/security requirements; these can differ from live-record deletion |

Clear scan history in Profile → Settings removes scan history; it does not cancel purchases or erase saved items retained separately by the app. Delete account in Profile → Edit profile requests account erasure. This removes the profile, registered devices, personal scans and Library saved records and ends sign-in access after completion. It may require Apple reauthorization. Contact support if you cannot complete the request.

Certain records remain after deletion: transaction and allowance evidence, consent evidence, provider-cost and deletion records can retain a former account identifier without its name, email or menu content. Such records are not automatically anonymous. They are restricted to the purposes above rather than reused for optional analytics or recognition improvement.

Photo objects and provider analytics data are removed through separate cleanup jobs; live-record removal is not a guarantee of simultaneous erasure of every provider or backup copy. A temporary failure is retried and must be investigated. We explain relevant exceptions in response to a deletion request. Do not assume uninstalling the app deletes server data. Account deletion does not cancel an Apple subscription.

## 9. Rights, requests and complaints

Depending on applicable law, you may request access, correction, deletion, restriction, objection or a portable copy, and withdraw consent. Email visualplate800@gmail.com. We request only the identity information reasonably needed to handle the request and respond within the applicable legal deadline. We do not penalize you for exercising privacy rights.

In Türkiye you may exercise rights under Article 11 of Law No. 6698 and use the applicable controller-application and KVKK complaint procedures. In the UK you may complain to the Information Commissioner's Office (https://ico.org.uk/make-a-complaint/); in the EEA, to your competent supervisory authority. Other applicable local complaint rights remain available.

## 10. Children, security and changes

Visual Plate is a general-audience travel and food service. Its App Store age rating does not determine a person's contractual or privacy-consent capacity. Where applicable law requires parental authorization, it must be obtained before the relevant account or optional processing is enabled. Contact us if you believe a child provided data without required authorization.

We use access controls and other measures appropriate to the service, but cannot promise absolute security. We publish policy changes with a new version and date, explain material changes appropriately and seek a new choice where required. Contact: visualplate800@gmail.com.


Related documents: [Terms of Use](/legal/2026-10-21/terms/) · [Privacy Policy](/legal/2026-10-22-google/privacy/) · [AI processing](/legal/2026-10-21/ai-processing/) · [Photo improvement](/legal/2026-10-21/photo-improvement/) · [Analytics](/legal/2026-10-21/analytics/).
