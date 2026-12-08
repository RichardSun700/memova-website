import type { JournalEntry } from "./journalEntries";

const base = "/journal/otter-alternative-in-person";
const coverSrc = `${base}/51-otter-alternative-in-person-cover.webp`;
const coverAlt = "Two coffee cups and an Apple Watch showing Memova Recording on a blue table.";

export const otterAlternativeArticle: JournalEntry = {
  slug: "otter-alternative-in-person",
  week: "Product Notes",
  date: "Dec 8, 2026",
  isoDate: "2026-12-08",
  author: "Avery",
  authorRole: "GTM at Memova",
  authorAvatar: "/journal/apple-watch-guides/00-avery-author-portrait.png",
  category: "Product Notes",
  readingTime: "7 min read",
  title: "Otter.ai Alternatives for In-Person Conversations",
  summary:
    "Otter is built around online meetings. If most of your conversations happen in person, on a walk, over coffee, or in class, here is what Otter offers there and which alternatives fit better when there is no laptop open.",
  seoTitle: "Otter.ai Alternatives for In-Person Conversations",
  metaDescription:
    "Looking for an Otter AI alternative for in-person talks? See what Otter’s plans include, where it fits, and how an Apple Watch recorder handles them offline.",
  canonicalPath: "/journal/otter-alternative-in-person/",
  cover: {
    src: coverSrc,
    alt: coverAlt,
    width: 2000,
    height: 1250,
  },
  editorialNote:
    "Memova, an Apple Watch voice recorder, is our own app, and it is one of the alternatives described here. Otter and Granola details come from their own websites and help pages, read on December 7, 2026, and may change. Reddit examples are individual users’ experiences, not a survey.",
  intro: [
    {
      type: "image",
      src: coverSrc,
      alt: coverAlt,
      width: 2000,
      height: 1250,
    },
    {
      type: "paragraph",
      text: "The best Otter AI alternative for in-person conversations is one that starts quickly without a laptop and keeps working through a long talk. Otter is strongest in online meetings, where its assistant joins Zoom, Google Meet, or Microsoft Teams for you. For face-to-face conversations, Otter offers a phone app, and the free plan caps each conversation’s transcript at 30 minutes.",
    },
    {
      type: "paragraph",
      text: "If you wear an Apple Watch, a recording app on your wrist can cover walking one-on-ones, coffee meetings, and classes without putting a phone on the table. Below we compare Otter with a few apps like Otter for in-person use, and say plainly where Otter is still the better choice.",
    },
  ],
  sections: [
    {
      id: "otter",
      heading: "What does Otter do well?",
      blocks: [
        {
          type: "list",
          items: [
            "**Online meetings.** Otter’s [apps page](https://otter.ai/apps) says its OtterPilot assistant auto-joins Zoom, Google Meet, and Microsoft Teams meetings to record audio, write notes, capture slides, and generate a summary.",
            "**Phone apps for in-person meetings.** The same page says you can use Otter’s iOS and Android apps for in-person and virtual meetings.",
            "**Team features.** Otter’s [pricing page](https://otter.ai/pricing) lists speaker identification, AI chat across meetings, integrations such as Salesforce, HubSpot, and Zapier on paid plans, and admin controls for larger teams.",
          ],
        },
        {
          type: "paragraph",
          text: "If most of your conversations are video calls and your team shares notes in one place, Otter is built for that.",
        },
      ],
    },
    {
      id: "limits",
      heading: "What are Otter’s limits for in-person conversations?",
      blocks: [
        {
          type: "paragraph",
          text: "Otter’s pricing page lists these limits by plan, as of December 2026:",
        },
        {
          type: "table",
          caption: "Otter plan limits that matter for in-person recording, from Otter’s pricing page",
          headers: ["Limit", "Basic (free)", "Paid plans"],
          rows: [
            ["Monthly transcription for meetings and in-app recordings", "300 minutes per user", "1,200 minutes per user on Pro. Unlimited on Business."],
            ["Monthly transcription for imported files", "300 minutes per user", "1,200 minutes per user on Pro. 6,000 minutes per user on Business."],
            ["Maximum transcription per conversation", "30 minutes", "90 minutes on Pro. 4 hours on Business."],
            ["Conversation history", "25 most recent", "Unlimited"],
            ["Imported audio or video files", "3 per user, ever", "10 per user per month on Pro. Unlimited file count on Business."],
          ],
        },
        {
          type: "paragraph",
          text: "For a quick chat, the free plan may be enough. For a lecture or long interview, check the 30-minute transcript cap on Basic. Otter’s [guide to Basic limits](https://help.otter.ai/hc/en-us/articles/360047538094-Conversation-import-and-app-limits-on-the-Basic-free-plan) says the audio can continue past 30 minutes, but you can access only the first 30 minutes of the transcript. Otter lists iOS and Android apps for in-person use. Its [supported-platform list](https://help.otter.ai/hc/en-us/articles/360047247594-System-requirements-hardware-compatibility) does not include Apple Watch.",
        },
      ],
    },
    {
      id: "alternatives",
      heading: "What are the best Otter alternatives for in-person conversations?",
      blocks: [
        {
          type: "paragraph",
          text: "Three options that work without a laptop, each with a different trade-off:",
        },
        {
          type: "list",
          items: [
            "**Apple Voice Memos.** Built into Apple Watch and iPhone. Apple’s [Voice Memos guide for Apple Watch](https://support.apple.com/guide/watch/voice-memos-apd441786282/watchos) says you can sync recordings to your iPhone with Voice Memos enabled in iCloud settings. Supported iPhones can [show a transcript](https://support.apple.com/guide/iphone/view-a-transcription-iph00953a982/ios) and, with Apple Intelligence, summarize it using Writing Tools. There is no separate app to install.",
            "**Memova.** [Memova](https://memova.ai/), an Apple Watch voice recorder, lets you start recording on the Watch and keep recording after the screen turns off. You can also record on your iPhone. On-device transcription works offline, recordings and transcripts are saved on your phone, and you can search by the words you remember. No account is needed.",
            "**Granola.** Granola’s [mobile guide](https://docs.granola.ai/help-center/ios/getting-started) describes notes for in-person meetings and outbound phone calls, with speakers identified, and an Apple Watch app that needs watchOS 11 or later. Its [Apple Watch guide](https://docs.granola.ai/help-center/ios/apple-watch) says recordings go from the Watch to your iPhone and are then uploaded to generate notes.",
          ],
        },
        {
          type: "image",
          src: `${base}/28-in-person-transcription-checklist.webp`,
          alt: "Checklist for choosing an in-person transcription app: speaker labels, microphone placement, no setup, where audio goes, and search.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "For a wider comparison of transcription apps for face-to-face talks, see [Best Conversation Transcription Apps for In-Person Talks](https://memova.ai/journal/conversation-transcription-app/).",
        },
      ],
    },
    {
      id: "compare",
      heading: "How does Otter compare with an Apple Watch recorder?",
      blocks: [
        {
          type: "table",
          caption: "Otter’s phone app and Memova on Apple Watch for in-person use",
          headers: ["Question", "Otter", "Memova on Apple Watch"],
          rows: [
            ["How you start", "Open the phone app and tap Record", "Tap to start on your wrist. Recording continues after the screen turns off."],
            ["Free plan for recording and transcription", "Up to 30 minutes of transcription per conversation", "Recording and on-device transcription are free. Recording time depends on battery, storage, and interruptions."],
            ["Where transcription happens", "On Otter’s servers", "On your iPhone, even offline; cloud is optional"],
            ["Account", "Required", "Not needed"],
            ["Best for", "Video calls and shared team notes", "Conversations away from a laptop"],
          ],
        },
        {
          type: "paragraph",
          text: "Battery is the trade-off on the Watch. In [one check of our own](https://memova.ai/journal/how-long-can-apple-watch-record/), a fully charged Apple Watch Series 12 still had 53% battery after 12 hours of Memova recording. Your result will depend on your settings and what else the Watch is doing.",
        },
      ],
    },
    {
      id: "privacy",
      heading: "Where does your audio go with Otter and with Memova?",
      blocks: [
        {
          type: "paragraph",
          text: "Otter’s [Privacy & Security page](https://otter.ai/privacy-security) says recordings start only when you or a participant press Record or invite Otter, and that data is stored on AWS with AES-256 encryption. Otter also says it trains its models on user data after de-identifying it, and that its AI service providers do not train on customer data.",
        },
        {
          type: "image",
          src: `${base}/10-where-your-audio-goes.webp`,
          alt: "Diagram of two paths: on-device, you record and transcribe on your iPhone and the text stays on your phone; in the cloud, the audio is uploaded, transcribed on a server, and the text is sent back.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "With Memova, on-device transcription keeps your audio on your phone. Cloud transcription is optional and applies to recordings you authorize. Uploaded audio is deleted immediately when transcription completes. The app retains its local original recordings for up to 30 days. Memova does not use your content to train general-purpose models. The [Memova privacy policy](https://memova.ai/privacy/) has the details.",
        },
        {
          type: "paragraph",
          text: "Recording, on-device transcription, and offline search are free in Memova. Meeting outcomes, such as decisions, owners, and next steps, use optional cloud AI processing of text you authorize. Free includes one full day of cloud AI processing and Pro includes unlimited cloud AI processing. See [Memova plans](https://memova.ai/#pro). For a step-by-step guide to notes from a meeting with no laptop, see [Automatic Meeting Notes for In-Person Meetings (No Laptop)](https://memova.ai/journal/in-person-meeting-notes-apple-watch/).",
        },
      ],
    },
    {
      id: "reddit",
      heading: "What do people say about switching from Otter?",
      blocks: [
        {
          type: "paragraph",
          text: "Reddit threads from the past two years show where Otter works in person and where people look elsewhere. These are individual users describing their own experience, not a survey, and their product claims are not verified.",
        },
        {
          type: "list",
          items: [
            "**Meetings on the move.** In an [r/digitalnomad thread about capturing in-person meetings while traveling](https://www.reddit.com/r/digitalnomad/comments/1s6swee/need_a_way_to_capture_inperson_meetings_when_im/), the poster met clients in cafés and on walks and said their phone recordings piled up unheard. One commenter found using a phone to record in Otter awkward in client meetings.",
            "**It can work in class.** In an [r/adhd_college thread](https://www.reddit.com/r/adhd_college/comments/1hkx4g3/help_with_motivation_organization/), a student with permission to record said they used Otter’s free plan with the phone on the desk and the screen off, and that an incoming call sometimes interrupted it.",
            "**Long sessions need restarts.** In an [r/DMAcademy thread about recording tabletop games](https://www.reddit.com/r/DMAcademy/comments/1kqcdyq/dms_do_you_record_your_sessions_with_a_recording/), one commenter recording in person with Otter said they had to stop and restart about every 90 minutes, though they found speaker labels decent.",
            "**Paying and still running out.** In an [r/Journalism thread asking for Otter alternatives](https://www.reddit.com/r/Journalism/comments/1vm8vdd/what_are_the_best_otter_ai_alternatives_for/), the poster said they often used up their monthly minutes on a paid plan and only needed file import and speaker labels, not a meeting bot.",
          ],
        },
        {
          type: "paragraph",
          text: "These reports describe different ways to use Otter in person. If you want to leave your phone in your pocket, you can start a recording from your wrist.",
        },
      ],
    },
    {
      id: "who",
      heading: "Should you switch from Otter?",
      blocks: [
        {
          type: "image",
          src: `${base}/52-call-or-in-person.webp`,
          alt: "Two cards compare recording and taking notes on video calls and in person.",
          width: 2000,
          height: 1250,
        },
        {
          type: "paragraph",
          text: "**Stay with Otter if** most of your meetings are on Zoom, Google Meet, or Teams, your team already shares notes there, or you need integrations with tools such as Salesforce or HubSpot.",
        },
        {
          type: "paragraph",
          text: "**Try an alternative if** your important conversations happen in person, you want to start recording without taking out your phone, or you would rather transcribe on your own device.",
        },
        {
          type: "paragraph",
          text: "You can also use both: Otter for video calls, and a Watch recorder for everything that happens away from your desk.",
        },
      ],
    },
    {
      id: "consent",
      heading: "Do you need permission to record an in-person conversation?",
      blocks: [
        {
          type: "paragraph",
          text: "Otter’s own privacy page says users must ask for consent and say when they are recording others. In the United States, [federal law](https://www.law.cornell.edu/uscode/text/18/2511) generally permits a participant to record or allows recording with one participant’s prior consent, subject to exceptions, and some states require everyone’s consent. The [Reporters Committee’s recording guide](https://www.rcfp.org/introduction-to-reporters-recording-guide/) summarizes the law state by state. Tell people and ask for permission before you record.",
        },
        {
          type: "note",
          text: "This is general information, not legal advice. If a recording matters for work or a dispute, check the rules where you are or ask a lawyer.",
        },
      ],
    },
    {
      id: "faq",
      heading: "Frequently Asked Questions",
      blocks: [
        {
          type: "paragraph",
          text: "**Is there a free Otter alternative for in-person meetings?**",
        },
        {
          type: "paragraph",
          text: "Yes. Apple’s Voice Memos is built in. Memova’s recording, on-device transcription, and offline search are free and work without an account. Granola’s [pricing page](https://www.granola.ai/pricing) says its mobile and Apple Watch apps are free to use. The free Basic plan limits meeting history.",
        },
        {
          type: "paragraph",
          text: "**How much can Otter transcribe on the free plan?**",
        },
        {
          type: "paragraph",
          text: "Otter’s pricing page lists a maximum of 30 transcription minutes per conversation and 300 minutes per month on Basic.",
        },
        {
          type: "paragraph",
          text: "**Does Otter work on Apple Watch?**",
        },
        {
          type: "paragraph",
          text: "Otter lists iOS and Android apps for recording in person. Its supported-platform list does not include Apple Watch.",
        },
        {
          type: "paragraph",
          text: "**Can I use Otter and an Apple Watch recorder together?**",
        },
        {
          type: "paragraph",
          text: "Yes. Use Otter where it joins your video calls, and a Watch recorder for conversations away from your laptop.",
        },
        {
          type: "paragraph",
          text: "**Do I need an account to use Memova?**",
        },
        {
          type: "paragraph",
          text: "No. Recording, on-device transcription, and offline search work without a Memova account.",
        },
      ],
    },
  ],
  relatedUpdates: [
    {
      label: "Available today",
      title: "Download Memova for Apple Watch and iPhone",
      href: "https://apps.apple.com/us/app/memova-ai/id6796284954",
    },
  ],
};
