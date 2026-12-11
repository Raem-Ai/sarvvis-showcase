---
title: Privacy policy
updated: 2026-12-05
---
## Who we are

SARVVIS is an AI front desk that answers the phone for businesses. It is a product of RAEM AI, Inc. ("RAEM", "we", "us"). This policy explains what SARVVIS collects, what it keeps and who it shares it with. It is written from how the software works today.

If you have a question, email hello@example.com.

## Who this policy covers

- **Business owners** who sign up for SARVVIS and use its console.
- **Callers**: people who call or text a business that uses SARVVIS. When you call one of these businesses, SARVVIS answers for that business.
- **Visitors** to sarvvis.ai.

## The short version

- SARVVIS does not record call audio. It keeps a written transcript of each call.
- We do not sell personal information. We show no ads, and we use no analytics or tracking tools.
- Caller information goes to the business that was called and to the service providers listed below.
- RAEM staff can see business and caller information, to support customers and run the service.
- There is no automatic deletion schedule yet. You can ask us by email to delete your information.

## Calls: what is said and what is kept

After choosing English or Spanish, every caller hears this notice before the assistant answers:

> "This call may be recorded for quality and to help us improve our service, and may be answered by our automated assistant."

Today, SARVVIS does not make or keep audio recordings of calls. What it keeps is text:

- a written transcript of both sides of the call, with the time of each line;
- a short summary, the reason for the call, how it ended, the language, and how long it lasted.

To hold the conversation, the caller's voice is sent in real time to our phone provider and its speech-to-text service, and the assistant's replies are turned into speech. The providers are listed below.

If we ever start keeping call audio, we will update this policy before we do.

## What we collect from callers

- Your phone number.
- What you say on the call, as a written transcript.
- Texts you exchange with the business through SARVVIS, if the business texts with callers.
- Details you choose to give: your name, email, service address or unit, what you need help with, and a good time to reach you.
- Your language choice.
- If you agree to receive a text: a record of that agreement (when, to which number, and how you agreed).
- If you opt out of texts: a record of your opt-out, so we keep honouring it.
- A log of the actions the assistant took, such as creating a request or sending a text.

## What we collect from business owners

- **Your account**: your email address. Sign-in, by email and password or with Google, is handled by Firebase Authentication, a Google service.
- **Your agreement**: when you accepted these terms, this policy and alert texts, and which version you accepted.
- **Business details you give us**: your alert phone, transfer number, the number you forward, your phone carrier, your booking link and your emergency contacts.
- **What SARVVIS learns about your business**:
  - pages from your website, up to 25 pages, read by our crawler "SARVVIS-Learner/1.0", which follows your robots.txt file;
  - your Google listing, including review text and star ratings (not reviewers' names);
  - files you upload (PDF, PNG or JPG) and the text read from them;
  - the business profile built from all of this, its saved versions, and the search data made from it.
- **Billing**: your Stripe customer and subscription IDs, your plan and its status, trial dates and minutes used. You enter your card on Stripe's page. Card numbers never reach us.
- **Texting registration**, only if your business registers to text callers: your legal name, EIN, address, website, and a representative's name, email, phone and title go to Twilio for carrier registration. We keep only the legal name and the last 4 digits of the EIN.

## How we use information

- To answer calls and texts as the business, take messages and requests, and flag urgent ones for the owner.
- To send business owners alerts by text and email about their calls, minutes and bill.
- To learn a business from its website, Google listing and files.
- To bill for plans, extra minutes and top-ups.
- To keep the service working and secure, and to give support.

We do not sell personal information. We show no ads, and we use no analytics or tracking tools.

## Who can see information

- **The business that was called.** Business owners see their calls, transcripts, contacts and requests in the SARVVIS console. Each business sees only its own.
- **RAEM staff.** Our platform administrators can see every business's information, including transcripts, to support customers and run the service.
- **Service providers**, listed below, each receiving the information shown.

## Service providers

| Provider | What it does for SARVVIS | What it receives |
|---|---|---|
| Twilio | Phone calls, text messages, phone numbers, phone line checks, texting registration | Call audio in real time, caller and business phone numbers, text messages, owner alert texts, the line type of the owner's alert phone, texting registration details |
| Deepgram, through Twilio | Turns speech into text | Caller audio |
| ElevenLabs, through Twilio | Turns the assistant's words into speech | The assistant's spoken words |
| Amazon Polly, through Twilio | Speaks the language menu and the notice | Only those fixed lines, no caller information |
| Anthropic (Claude) | The AI that holds the conversation and learns the business | Call and text transcripts, the caller's number, the business profile; when learning: website text, Google listing text, uploaded files and their text, and setup answers |
| Google Cloud (Firestore, Cloud Storage, Cloud Run, Cloud Functions, Secret Manager, Logging) | Hosting and storage | Everything SARVVIS stores |
| Google Vertex AI | Search over a business's knowledge | Pieces of the business's knowledge, and the search phrase the assistant builds from a caller's question |
| Google Places | Finds the business's Google listing | The business name or website as a search; it returns the listing and its reviews |
| Firebase Authentication (Google) | Owner sign-in | Owner email, password or Google sign-in |
| Stripe | Payments | Business ID, owner email, business name, plan, top-ups and invoices; the card you enter on Stripe's page |
| Resend | Email | Owner email address and each email's subject and body |
| Google Fonts | Fonts in the SARVVIS console | Your IP address and browser details when a console page loads |

## Where information is stored

Our database and servers run on Google Cloud in the us-east1 region, in the United States. The search data for a business's knowledge is made by Google Vertex AI in the us-central1 region, also in the United States.

## How long we keep information

There is no automatic deletion schedule yet. Today:

- Transcripts, contacts, requests, text records and the assistant's action log are kept with no set end date.
- Canceling a plan does not delete any information.
- The words of owner alert emails and texts are deleted once they are sent. A record of each send (who it went to and whether it went through) stays.
- Text learned from a website, Google listing or uploaded file is replaced each time SARVVIS learns the business again.
- A scrambled copy of a caller's number, used to stop call loops while a call rings through to the owner, expires after one hour.

## Deleting information and your choices

- **Uploaded files**: business owners can delete them in the console. Text already read from a file is not removed at the same moment: it can stay in the business profile and its saved versions.
- **Your account and your business's information**: there is no delete button yet. Email hello@example.com from your account email and we will delete it within 30 days, then confirm by email.
- **Callers**: to ask for your information to be deleted, contact the business you called, or email hello@example.com with your phone number and the business's name. We act on deletion requests within 30 days.
- **Opt-outs**: if you opted out of texts, we keep that record even after a deletion request, so we keep honouring it.
- **Texts**: reply STOP to any text. Our Texting consent page explains how texts work.

## Texts

SARVVIS texts a caller only when the caller agrees, and every text says how to stop. Your mobile number and your agreement to receive texts are not shared with third parties for their marketing. Our Texting consent page has the details.

## Security

- Connections to SARVVIS are encrypted: HTTPS for pages and secure WebSockets for call audio.
- Stored data is encrypted by Google Cloud by default.
- Every message from our phone provider is checked for a valid Twilio signature, and every payment notice for a valid Stripe signature.
- Each business can see only its own information in the console.
- Our service passwords and keys are kept in Google Secret Manager.
- We never handle card numbers.

## This website

sarvvis.ai sets no cookies and loads no outside scripts, trackers or fonts. It remembers two things in your browser: your light or dark choice and the last photo it showed you.

The SARVVIS console, where business owners sign in, loads fonts from Google Fonts, so Google receives your IP address and browser details. The console uses no analytics and no ads.

## Children

SARVVIS is a service for businesses. It is not meant for children.

## Changes to this policy

When this policy changes, we post the new version on this page with a new date. Every signup records which version was accepted.

## Contact

Email hello@example.com.
