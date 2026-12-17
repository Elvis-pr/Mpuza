# MPUZA Store Listing Draft

Draft for review only. Do not submit until the production deployment is public,
the legal operator details are confirmed, screenshots are captured from release
builds, and each store's privacy and age-rating questionnaires are completed.

## Shared details

- App name: MPUZA: Campus to Career
- Android application ID: `com.mpuza.app`
- iOS bundle ID: `com.mpuza.app`
- Support contact: rutagengwamercielvis@gmail.com
- Privacy policy: https://client-lyart-iota-19.vercel.app/privacy-policy.html
- Account deletion: https://client-lyart-iota-19.vercel.app/delete-account
- Operator name supplied for this draft: RUTAGENGWAS (confirm exact legal name and country)
- Suggested category: Education (confirm in each console)

The website and API are publicly reachable at these URLs. The currently served
privacy page is still an older draft; deploy the current repository changes
before using these URLs in a store submission.

## Google Play

### Short description

Explore jobs and internships, track applications, and connect with students.

### Full description

Make your next career step with MPUZA.

MPUZA helps students and early-career job seekers explore opportunities and
organize their career journey in one place.

With MPUZA, you can:

- Explore internships and full-time opportunities, including Rwanda-focused
  listings and selected opportunities from external job sources.
- Save opportunities and keep notes on your application progress.
- Build a profile with your skills and career interests.
- Connect with other members through one-to-one messages, voice and video
  notes, and audio or video calls.
- Attach application details and a CV when using the application features.

Job listings may link to external providers. Check each listing and the
provider's terms before applying. MPUZA does not guarantee that a listing is
available, accurate, or that an application will receive a response.

An account is needed for profiles, application tracking, and Connect features.
Camera and microphone access is requested only when you choose to record a
media note or start a call.

### Console items still required

- Screenshots for required device formats and store listing graphics.
- Complete the Data safety form based on the production SDKs and data flows.
- Complete the content rating questionnaire; do not infer the rating.
- Confirm target countries, support website, and contact details.

## Apple App Store

### Name

MPUZA: Campus to Career

### Subtitle

Jobs, skills & student careers

### Promotional text

Explore career opportunities, organize application progress, and connect with
students and early-career peers.

### Description

Make your next career step with MPUZA.

MPUZA helps students and early-career job seekers explore opportunities and
organize their career journey in one place.

Explore internships and full-time opportunities, including Rwanda-focused
listings and selected opportunities from external job sources. Save roles and
keep notes on your application progress. Build a profile with your skills and
career interests, and connect with other members through one-to-one messages,
voice and video notes, and audio or video calls.

You can add application details and attach a CV when using application
features. Job listings may link to external providers. Check each listing and
the provider's terms before applying. MPUZA does not guarantee that a listing
is available, accurate, or that an application will receive a response.

An account is needed for profiles, application tracking, and Connect features.
Camera and microphone access is requested only when you choose to record a
media note or start a call.

### Keywords

careers,jobs,internships,students,skills,applications,Rwanda

### App Review notes and console items

- Provide a working review account and instructions for accessing Connect.
- Complete App Privacy details from the production build and backend behavior.
- Complete the age-rating questionnaire; do not infer the rating.
- Provide screenshots for required iPhone and iPad display sizes.
- Confirm whether the supplied operator name is the exact seller/legal entity.

## Before submission

- Publish the privacy policy, community guidelines, and account deletion page
  on public HTTPS URLs that do not require Vercel SSO.
- Confirm the policy's operator identity, country, data practices, and support
  contact before treating it as final legal copy.
- Implement server-enforced, cross-device moderation and member blocking.
  Current blocking preferences are stored only on the user's device.
- Test account deletion against the live database and storage, including CVs,
  profile data, messages, and uploaded media.
- Test release builds on real Android and iOS devices.
- Sign the Android App Bundle and iOS archive with the store accounts' release
  credentials; do not commit signing keys or provisioning credentials.
