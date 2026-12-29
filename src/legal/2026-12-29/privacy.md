# Privacy Policy

## Website analytics

Our website uses Vercel Web Analytics to measure visits and page views in aggregate, including referral sources, approximate location, and browser and device information. It does not use analytics cookies or advertising identifiers, and we do not send account details, menu photos or menu text. We remove query strings and fragments from page URLs before sending page views. This website measurement is separate from optional analytics in the iPhone app. Vercel processes network information to provide this service. See [Vercel Web Analytics privacy information](https://vercel.com/docs/analytics/privacy-policy).

## Account requirement for subscriptions

A Visual Plate account is required to purchase, restore and use a subscription. Your subscription and dish allowances are linked to your Visual Plate account. Your Apple Account handles payment; it does not replace your Visual Plate account.

Version: 2026-12-29. Effective upon publication; this version supersedes earlier current-page text only when published.

## 1. Controller and contact

Furkan Titiz, an individual developer based in Türkiye, is responsible for personal-data processing for Visual Plate. Privacy and support: support@visualplate.app. Mailing address: Koyuncu Mah. Güzeloluk Cad. No: 348, Erdemli, Mersin 33730, Türkiye.

This Policy covers the Visual Plate app and its informational website. AI sharing, optional analytics and photo improvement each have their own notice and their own setting. AI sharing is allowed when you choose Agree and continue on the account-creation screen that describes it, or when you allow it in the app's separate AI question; section 4 explains both. Accepting the Terms does not enable analytics or photo improvement, and granting camera access enables none of these uses.

## 2. Information and purposes

| Information | Purpose |
|---|---|
| Account identifiers and information supplied by Sign in with Apple or Google, including an email or Apple relay address and, where Google supplies them, a profile name and profile-image URL | Create, authenticate and protect your account |
| Installation credentials, registered-device and session records | Authorize access, secure sessions and prevent allowance abuse |
| Menu text recognized on your device, language context, scan operation identifiers, dish results, history, saved items and the names of folders you create in Library | Match dishes, return results and provide Library features |
| Dish names taken from your menu, sent without account information, when AI processing is allowed | Find matching public articles and photographs on Wikipedia and Wikimedia Commons |
| Successful unlocks, remaining allowance and billing-period records | Enforce free and paid allowances and avoid duplicate deductions |
| Apple transaction, renewal, product and subscription-verification records | Verify purchases, provide access and handle restoration, refunds and revocations |
| Network, request, error and security information, which can include IP addresses at service providers | Deliver and secure the service, rate-limit requests and investigate faults |
| Support and rights-request messages and attachments you choose to send | Respond, investigate complaints and resolve requests |
| Optional analytics events, only with permission and when analytics is enabled | Understand feature use and reliability; see the Analytics Notice |
| Optional sanitized menu-photo copies and linked recognition findings, only with permission | Controlled recognition review; see the Photo Improvement Notice |

For existing email/password accounts, Supabase Auth verifies the email address and password submitted through our sign-in service. We do not save the password on your iPhone or in our application database, and it is not sent to OpenAI or RevenueCat. Session credentials are stored securely on the device to keep you signed in. New accounts can be created with Apple or Google.

Apple handles payments. We do not receive your full payment-card number. You are not required to provide unrelated personal information in menu images or text. Without account or purchase information necessary for a requested feature, we may be unable to provide that feature. Declining analytics or photo improvement does not reduce scanning, free dishes or your plan. Section 4 explains how scans work without AI sharing.

## 3. Camera, selected photos and device processing

Camera permission lets you capture a menu. The photo picker provides the image you select rather than general access to your photo library. You can manage camera permission in iOS Settings.

The current menu-scanning flow reads text on your device. The normal scan request sends candidate menu lines and language context to our server, not the menu photograph. The current flow does not send GPS coordinates or a destination-country value with that request. Photograph upload is a separate, optional improvement flow described below. This statement concerns the current menu scanner, not a promise that every device permission is a server transfer.

The scan can temporarily hold an image in app memory for processing. The optional improvement copy is re-encoded and server-sanitized to remove embedded metadata, including EXIF/GPS, before storage. This does not remove personal information visibly written or pictured in an image; avoid submitting it.

## Story photos, drafts and sharing

Story creation is separate from menu scanning and optional photo improvement. You can select photos with the system photo picker or take a photo after allowing camera access. The Story editor processes those photos and your edits on your device; this feature does not upload them to Visual Plate's servers or send them to OpenAI or the photo-improvement service.

The app can keep one local Story draft containing its photos, captions and layout choices, associated with the current account and dish. The draft file uses iOS complete file protection and is excluded from device backups. A draft becomes ineligible to restore 24 hours after its last saved edit. Expired or invalid drafts are removed when the app next checks them; this is not a guarantee of deletion at exactly 24 hours while the app is closed. Discarding a draft removes it from the app's draft store.

Save to Photos asks for permission to add the rendered image to your photo library. Sharing passes a temporary rendered image to the destination you select in the iOS share sheet. The exported PNG is rendered from fresh pixels without copying the original photo's embedded EXIF/GPS metadata or photo-library identifiers. This does not remove faces, locations, names or other personal information visible in your photos or captions. Review the preview before saving or sharing.

Copies saved to Photos or received by another app or person are outside Visual Plate's draft store. Deleting your draft, scan history or Visual Plate account does not delete those copies. Manage them in Photos or with the destination service; its own privacy practices apply. Completion of the system sharing action does not confirm publication in another app.

## Nickname and local reminders

You may set an optional nickname in Profile → Edit profile. It is stored with your account in our backend and cached on the device for personalized greetings and reminders. You can change or clear it in the same profile editor. A nickname does not need to be your legal name; avoid entering sensitive information.

If you enable Occasional reminders in Profile and allow iOS notifications, the app schedules local reminders on your iPhone using account status, available dish allowance and Library activity. Reminder preferences, scheduling state and relevant account or Library item identifiers are kept on the device. This reminder feature uses local notifications rather than a remote push-notification service. Some reminders can include your nickname; notification previews may be visible to other people depending on your iPhone settings. Turn reminders off in Profile → Occasional reminders, or manage notification permission and previews in iPhone Settings → Notifications → Visual Plate. These reminders are separate from the optional analytics choice.

## 4. Catalog matching and AI

If you have granted the current AI-sharing permission, OpenAI receives information from your scan for three purposes:

- **Reading the menu.** At the start of a scan, our server sends the menu lines recognized on your iPhone together, including any section headings and printed prices among them, with your language setting and any applicable country context. OpenAI's answer tells us which lines are dishes or drinks. This happens before we look dishes up in our catalog, so it can include dishes the catalog already holds.
- **Describing a dish.** Our server then checks available catalog information. If the catalog cannot supply a dish, OpenAI receives that dish's menu text, the kind of food named by the heading above it on the menu (such as pizza or pasta), any applicable country context and short extracts from public reference articles to generate dish information.
- **Checking a reference photograph.** OpenAI receives the dish name and description with the web address, file name and caption of a public photograph, to check whether the photograph shows the dish. This is not your menu photograph.

These requests do not include your account email, account identifier, scan history or menu photograph. Menu text is sent as it was recognized; do not include personal details in it.

With the same permission, our server also searches Wikipedia and Wikimedia Commons for articles and photographs of a dish our catalog does not hold. The search contains the dish name from the menu, completed with that kind of food if the name leaves it out (for example, "Pepperoni pizza"), and, where available, other names of the dish such as its English name. It comes from our server, not your iPhone, and does not include your account information.

OpenAI processes API requests under its applicable business terms and data controls. Its published default API policy does not use API content for model training unless the customer opts in, and allows abuse-monitoring retention generally up to 30 days, subject to exceptions. We do not promise zero retention or an account-specific regional-processing arrangement without verifying it. See https://developers.openai.com/api/docs/guides/your-data.

Permission to share with a third-party AI service is separate from optional analytics and photo improvement. From app version 1.0.6, the app asks for it while you create your account: the "Before you continue" screen names OpenAI, says that the text of your menu is sent and links to the AI Processing Notice, and choosing Agree and continue both accepts the Terms and allows AI sharing. In earlier app versions, or when your account has no answer to the current notice, the app asks in a separate screen before a scan, where you can choose Not now. We record this permission separately from your acceptance of the Terms.

You can turn AI sharing off at any time in Profile → Privacy settings, including before your first scan, and keep your account. Without permission, catalog matching remains available, while AI-dependent results and the related Wikipedia and Wikimedia Commons searches are unavailable. Turning AI sharing off on an offline iPhone stops new AI-enabled submissions there; queued server work cannot learn the withdrawal until it reconnects. Requests already sent to OpenAI cannot be recalled. Dish information and photographs prepared for a menu name may be reused for other people whose menus contain the same name; they do not see who scanned it. General catalog facts may be reused independently of your private scan records; your account history and optional personal photo copies are not published in the shared catalog.

## Dish photographs on your iPhone

When your results or Library show dish photographs, your iPhone downloads them from where they are stored: Sanity's content delivery network or our file storage at Supabase for catalog photographs, or Wikimedia's servers for photographs from Wikimedia Commons. The service that supplies a photograph receives the technical network information needed to deliver it, such as your IP address and the photograph requested. We do not add your name, email or account identifier to requests to Sanity or Wikimedia. We store only catalog photographs of dishes with Sanity, not your menu photographs, menu text, Story photos, scan history or saved items.

From app version 1.0.5, the app keeps copies of downloaded dish photographs in its cache on your iPhone so they appear faster next time. These are reference photographs of dishes, not your menu photographs. When this cache grows beyond about 150 MB, the app removes the oldest copies the next time it loads photographs, and iOS may clear the cache when storage is low. Clearing scan history, signing out or deleting your account does not itself empty this cache; deleting the app from your iPhone does.

## 5. Optional choices

**Analytics:** When offered and enabled, PostHog receives a limited set of app events under a random, account-specific analytics identifier only after permission to the current notice. It is pseudonymous, not anonymous: Visual Plate associates it with your account to manage consent and deletion. It is not your account or device identifier. Event payloads exclude menu photos, menu text and email. See the Analytics Notice for network metadata and retention details. A configured project key alone does not enable collection: a signed-in account must have permission under the current Analytics Notice. If no current notice is available, analytics cannot be allowed. When enabled, the client requests a pseudonymous PostHog person profile under that random identifier for associated-event deletion; it does not identify or alias the profile to your sign-in identity or send your name, email or nickname as profile properties. The configured capture endpoint is PostHog US Cloud. Optional Visual Plate product analytics activation is currently on hold. Publishing this Policy does not enable it or replace the separate Analytics Notice and permission requirements.

**Photo improvement:** If you opt in, a separate sanitized menu-photo copy and associated recognition results/findings can be used by authorized reviewers to evaluate OCR and dish matching. These copies stay in restricted storage, are not public and are not sent to an external AI provider for model training. Copies reach their retention deadline after 30 days, with earlier removal after withdrawal, rejection or account deletion. Cleanup is scheduled at 15-minute intervals; completion depends on a successful run. Failed photo deletions are retried up to eight failed attempts, after which operator intervention is required. The Photo Improvement Notice explains the process.

Change these choices in Profile → Privacy settings. Permission starts only after it is saved by the server. Turning a choice off stops new optional collection on that iPhone immediately. If offline, the app retains the withdrawal request and retries; other devices cannot learn an offline change until it reaches the server. A changed notice may require a fresh choice. Withdrawal does not make earlier lawful processing unlawful.

## 6. Recipients and international processing

**Google sign-in:** You may create an account or sign in with Google instead of Apple. Google verifies your Google account and supplies identity tokens, your email address and basic profile information, which Supabase processes for account authentication. We do not request access to Gmail messages, contacts, Google Drive or your Google Photos library. Your in-app display name remains your chosen nickname. We do not send your dish scans, Library history or subscription details to Google as part of signing in. Google's sign-in service also processes the technical information needed to authenticate you under its own privacy policy: https://policies.google.com/privacy. Google's sign-in SDK declares collection of account and device identifiers, other usage and technical information, and approximate location for authentication, security and SDK analytics. Its declared categories also include a phone number; this does not mean Visual Plate requests your phone number or receives it in your basic sign-in profile. SDK analytics is distinct from optional Visual Plate product analytics and is not controlled by that in-app choice. The current scan flow does not request GPS location. Google may process information internationally. Signing out clears the app's Google SDK session; deleting your Visual Plate account removes our account data and does not delete your Google account. Different Apple and Google identities can represent separate Visual Plate accounts, especially when Apple Hide My Email is used; signing in with a different provider does not automatically transfer purchases or allowances.

**Subscriptions:** RevenueCat receives your account UUID and App Store purchase/renewal records to maintain subscription reporting and reconciliation. Apple continues to process payments; our server remains responsible for dish allowances. We do not send RevenueCat your name, email, menu photographs, menu text or Library history as customer attributes. Its SDK also processes the technical network and app/store information needed to provide the service. Automatic advertising-device-identifier collection and optional SDK diagnostics are disabled. Subscription reporting is separate from the optional product-analytics choice and is not used for advertising or cross-app tracking. When you delete your account, our server requests deletion of the corresponding RevenueCat customer record; provider deletion may complete asynchronously and temporary failures are retried. Deleting this record does not cancel your Apple subscription. RevenueCat privacy information: https://www.revenuecat.com/privacy-policy; processing terms: https://www.revenuecat.com/dpa.

We use Supabase for authentication, database, private file storage and backend functions; Sanity for storing and delivering catalog photographs of dishes; Apple for sign-in and App Store transactions; Google for optional Google sign-in; RevenueCat for subscription infrastructure and reporting; OpenAI for reading menu lines, dish descriptions and photograph checks when AI processing is allowed; Wikipedia and Wikimedia Commons, operated by the Wikimedia Foundation, for public articles and photographs; and PostHog only for optional analytics when enabled. The informational website is hosted on Vercel, which necessarily processes request and network information to serve and secure pages. Google Gmail processes support, privacy and rights-request messages you elect to send to support@visualplate.app. Necessary access may also be provided for legal duties, security incidents or rights disputes.

The Wikimedia Foundation is based in the United States and handles the requests it receives under its own privacy policy: https://foundation.wikimedia.org/wiki/Policy:Privacy_policy. It is an independent organization and does not endorse Visual Plate.

Sanity is provided by Sanity AS in Norway and Sanity US Inc. in the United States. Its privacy policy says that it logs the IP address of people who request content, to prevent fraudulent use such as denial-of-service attacks, and that it deletes or anonymizes logs within 90 days: https://www.sanity.io/legal/privacy.

RevenueCat is a US-based provider; we do not claim its processing is confined to Europe. The current Supabase project is in Ireland. The developer accesses the service from Türkiye. The current OpenAI integration uses its standard API endpoint, without a verified Europe-only processing arrangement. Provider infrastructure, support or subprocessors may process information in other countries, including the United States; an Irish database does not mean all processing remains in Ireland. Contact us for information about applicable international-transfer arrangements. Required transfer safeguards must be in place for the relevant jurisdiction. A permission toggle or acceptance of these Terms is not a substitute for those arrangements.

We do not sell personal information or use the described data for cross-service targeted advertising. We do not run advertising SDKs in the described MVP. A third-party source link opens a service whose own privacy practices apply.

## 7. Legal bases

Where applicable, account management, requested scans, Library and purchase verification rely on performance of our contract with you; necessary and proportionate security and fraud prevention rely on legitimate interests; legally required records rely on legal obligations; and optional analytics, photo improvement and processing requiring permission rely on consent. We assess these bases under the applicable jurisdiction; consent is not required for every necessary service operation.

You can object to legitimate-interest processing or withdraw consent by contacting us, subject to applicable law. We do not use dish matching to make decisions producing legal or similarly significant effects about you.

## 8. Retention and deletion

| Category | Period or retention criterion |
|---|---|
| Local Story draft | Ineligible to restore 24 hours after the last saved edit; removed on the next draft validation or when discarded, rather than by a guaranteed background timer |
| Saved or shared Story copies | Managed by you in Photos or by the destination service; not removed by Visual Plate account deletion |
| Menu photographs for the normal scan | Processed on device; not uploaded by the normal scan request |
| Dish photographs cached on your iPhone | Kept on the device up to about 150 MB, oldest removed first; removed when iOS clears the cache or you delete the app, not by clearing history or deleting your account |
| Account and Library information | Kept to provide access while the account is open, until you clear applicable history, remove an item or delete the account; subscription expiry alone does not remove unlocked results |
| Optional improvement copies and linked evaluations | 30-day deadline from receipt, followed by a successful cleanup run scheduled at 15-minute intervals; earlier withdrawal, rejection or account deletion starts removal |
| Support and rights-request correspondence | Our retention policy is to remove closed requests after 12 months from the last message or relevant case action, whichever is later. Daily cleanup moves eligible requests marked with a valid closure/action date to Trash; unlabelled requests need manual review. Moving a request to Gmail Trash is not permanent deletion: Gmail normally deletes it after another 30 days unless deleted sooner. Open requests, drafts and justified legal/dispute holds require separate review |
| Transient rate-limit windows in our database | Eligible for cleanup once older than one day |
| Purchase, allowance, consent and deletion evidence | Limited records needed for transaction reconciliation, refunds, security, demonstrating choices or legal claims; reviewed at least every 90 days for purpose and necessity. The review interval is not an automatic deletion deadline; final retention depends on applicable obligations and substantiated disputes |
| Provider technical logs and backup copies | Provider-specific logging and recovery cycles, access restrictions and applicable legal/security requirements; these differ from live-record deletion and do not establish a single deletion deadline for all copies |

Clear scan history in Profile → Clear scan history removes scan history; it does not cancel purchases or erase saved items retained separately by the app. Delete account in Profile → Edit profile → Delete account requests account erasure. This removes the profile, registered devices, personal scans and Library saved records, including folders, and ends sign-in access after completion. It may require Apple reauthorization. Contact support if you cannot complete the request.

Certain records remain after deletion: transaction and allowance evidence, consent evidence, provider-cost and deletion records can retain a former account identifier without its name, email or menu content. These records may include former account identifiers, transaction identifiers, consent versions and dates, and deletion-job references. Such records are not automatically anonymous. They are restricted to the purposes above rather than reused for optional analytics or recognition improvement.

We review retained records at least every 90 days for their continuing purpose, necessary fields, applicable obligations and substantiated disputes, and whether they can be minimized or removed. This is a review rule, not a promise to erase purchase or consent evidence after 90 days. Pending or failed deletion work remains available until it can be completed. We have not established one fixed retention period for all transaction, consent and deletion evidence.

Supabase platform logs, database audit or scheduler records and recovery copies have separate lifecycles. The current Free plan provides a one-day platform API/database log access window; that is not a deletion schedule for database-held scheduler or audit records, or proof that every underlying copy has been erased. Our current plan does not include customer-accessible scheduled database backups. This does not establish that no internal recovery copies exist or promise their immediate erasure. Database recovery copies and stored image objects are separate; restoring a database does not restore a deleted Storage object. Other providers apply their own technical-log and recovery rules. Contact us about the scope of an individual deletion request.

Photo objects and provider analytics data are removed through separate cleanup jobs; live-record removal is not a guarantee of simultaneous erasure of every provider or backup copy. Photo and analytics cleanup failures are retried up to eight failed attempts; further processing requires an operator to fix the cause and requeue the work. A provider accepting a deletion request is not proof that all associated events or copies have been erased. We explain relevant exceptions in response to a deletion request. Do not assume uninstalling the app deletes server data. Account deletion does not cancel an Apple subscription.

## 9. Rights, requests and complaints

Depending on applicable law, you may request access, correction, deletion, restriction, objection or a portable copy, and withdraw consent. Email support@visualplate.app. We request only the identity information reasonably needed to handle the request and respond within the applicable legal deadline. We do not penalize you for exercising privacy rights.

In Türkiye you may exercise rights under Article 11 of Law No. 6698 and use the applicable controller-application and KVKK complaint procedures. In the UK you may complain to the Information Commissioner's Office (https://ico.org.uk/make-a-complaint/); in the EEA, to your competent supervisory authority. Other applicable local complaint rights remain available.

## 10. Children, security and changes

Visual Plate is a general-audience travel and food service. Its App Store age rating does not determine a person's contractual or privacy-consent capacity. Where applicable law requires parental authorization, it must be obtained before the relevant account or optional processing is enabled. Contact us if you believe a child provided data without required authorization.

We use access controls and other measures appropriate to the service, but cannot promise absolute security. We publish policy changes with a new version and date, explain material changes appropriately and seek a new choice where required. Contact: support@visualplate.app.

Related documents: [Terms of Use](/legal/2026-12-15/terms/) · [Privacy Policy](/legal/2026-12-29/privacy/) · [AI processing](/legal/2026-12-26/ai-processing/) · [Photo improvement](/legal/2026-12-03/photo-improvement/) · [Analytics](/analytics/).
